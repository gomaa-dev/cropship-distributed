import { Test, TestingModule } from '@nestjs/testing';
import { Job } from 'bullmq';
import { RefundApprovalRetryWorker } from '../../../infra/processors/refund-retry.processor';
import { IAdminOrderGateway } from '../../../application/contracts/admin-order.gateway.interface';
import { QueueIdempotencyGuard } from '@shared/modules/cache/guards/queue-idempotency.guard';

describe('RefundApprovalRetryWorker', () => {
  let worker: RefundApprovalRetryWorker;
  let orderGateway: IAdminOrderGateway;
  let guard: QueueIdempotencyGuard;

  const mockOrderGateway = {
    retryRefund: jest.fn(),
  };

  const mockGuard = {
    canProcess: jest.fn().mockResolvedValue(true),
    complete: jest.fn().mockResolvedValue(undefined),
    fail: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RefundApprovalRetryWorker,
        {
          provide: IAdminOrderGateway,
          useValue: mockOrderGateway,
        },
        {
          provide: QueueIdempotencyGuard,
          useValue: mockGuard,
        },
      ],
    }).compile();

    worker = module.get<RefundApprovalRetryWorker>(RefundApprovalRetryWorker);
    orderGateway = module.get<IAdminOrderGateway>(IAdminOrderGateway);
    guard = module.get<QueueIdempotencyGuard>(QueueIdempotencyGuard);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(worker).toBeDefined();
  });

  it('should skip retry if isPermanent is true', async () => {
    const job = {
      data: {
        payload: {
          refundRequestId: 'req-123',
          isPermanent: true,
        },
      },
    } as Job;

    await worker.process(job);

    expect(orderGateway.retryRefund).not.toHaveBeenCalled();
  });

  it('should call retryRefund if isPermanent is false', async () => {
    const job = {
      data: {
        payload: {
          refundRequestId: 'req-123',
          isPermanent: false,
        },
      },
      attemptsMade: 0,
      id: 'job-123',
    } as Job;

    await worker.process(job);

    expect(orderGateway.retryRefund).toHaveBeenCalledWith('req-123', 'SYSTEM_RETRY');
    expect(guard.complete).toHaveBeenCalled();
  });

  it('should throw error if retryRefund fails', async () => {
    const job = {
      data: {
        payload: {
          refundRequestId: 'req-123',
          isPermanent: false,
        },
      },
      attemptsMade: 0,
      id: 'job-123',
    } as Job;

    mockOrderGateway.retryRefund.mockRejectedValue(new Error('Retry failed'));

    await expect(worker.process(job)).rejects.toThrow('Retry failed');
    expect(guard.fail).toHaveBeenCalled();
  });
});
