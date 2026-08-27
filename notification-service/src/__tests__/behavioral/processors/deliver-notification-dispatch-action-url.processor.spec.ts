import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { DeliverNotificationDispatchProcessor } from '@modules/notification/infra/processors/deliver-notification-dispatch.processor';

describe('DeliverNotificationDispatchProcessor (Action URL)', () => {
  let processor: DeliverNotificationDispatchProcessor;
  let mockSmsProvider: any;
  let mockEmailProvider: any;
  let mockPushProvider: any;
  let mockWhatsappProvider: any;
  let mockUpdateStatusUseCase: any;
  let mockTriggerChannelFallbackUseCase: any;
  let mockDispatchRepo: any;
  let mockDeadLetterRepo: any;
  let mockIdempotencyGuard: any;

  beforeEach(() => {
    mockSmsProvider = { send: jest.fn() };
    mockEmailProvider = { send: jest.fn() };
    mockPushProvider = { send: jest.fn() };
    mockWhatsappProvider = { send: jest.fn() };
    mockUpdateStatusUseCase = { execute: jest.fn() };
    mockTriggerChannelFallbackUseCase = { execute: jest.fn() };
    mockDispatchRepo = { 
      findAttemptByChannel: jest.fn(),
      saveDeliveryAttempt: jest.fn()
    };
    mockDeadLetterRepo = { create: jest.fn() };
    mockIdempotencyGuard = { 
      canProcess: jest.fn().mockResolvedValue(true),
      complete: jest.fn()
    };

    processor = new DeliverNotificationDispatchProcessor(
      mockSmsProvider,
      mockEmailProvider,
      mockPushProvider,
      mockWhatsappProvider,
      mockUpdateStatusUseCase,
      mockTriggerChannelFallbackUseCase,
      mockDispatchRepo,
      mockDeadLetterRepo,
      mockIdempotencyGuard,
    );

    // Suppress logger for tests
    (processor as any).logger = new Logger();
    jest.spyOn((processor as any).logger, 'error').mockImplementation(() => {});
    jest.spyOn((processor as any).logger, 'warn').mockImplementation(() => {});
    jest.spyOn((processor as any).logger, 'log').mockImplementation(() => {});
  });

  it('should pass actionUrl to Push provider metadata', async () => {
    const job: Partial<Job> = {
      name: 'push',
      data: {
        dispatchId: '550e8400-e29b-41d4-a716-446655440000',
        eventId: 'evt-1',
        userId: 'user-1',
        to: 'token-1',
        title: 'Title',
        body: 'Body',
        actionUrl: '/orders/ord-1',
      },
      attemptsMade: 0,
      opts: { attempts: 3 },
    };

    mockPushProvider.send.mockResolvedValue({ success: true, messageId: 'msg-1' });
    mockDispatchRepo.findAttemptByChannel.mockResolvedValue(null);

    await processor.process(job as Job);

    expect(mockPushProvider.send).toHaveBeenCalledWith(expect.objectContaining({
      data: { actionUrl: '/orders/ord-1' }
    }));
  });

  it('should handle null actionUrl for Push provider', async () => {
    const job: Partial<Job> = {
      name: 'push',
      data: {
        dispatchId: '550e8400-e29b-41d4-a716-446655440000',
        eventId: 'evt-2',
        userId: 'user-2',
        to: 'token-2',
        title: 'Title',
        body: 'Body',
        actionUrl: null,
      },
      attemptsMade: 0,
      opts: { attempts: 3 },
    };

    mockPushProvider.send.mockResolvedValue({ success: true, messageId: 'msg-2' });
    mockDispatchRepo.findAttemptByChannel.mockResolvedValue(null);

    await processor.process(job as Job);

    expect(mockPushProvider.send).toHaveBeenCalledWith(expect.objectContaining({
      data: undefined
    }));
  });
});
