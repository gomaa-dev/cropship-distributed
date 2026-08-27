import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { DeliverNotificationDispatchProcessor } from '@modules/notification/infra/processors/deliver-notification-dispatch.processor';
import { NotificationDeadLetterRepository } from '@modules/notification/infra/repos/notification-dead-letter.repository';
import { NotificationChannel } from '@shared/domain/enums';

describe('DeliverNotificationDispatchProcessor DLQ Creation (Behavioral)', () => {
  let processor: DeliverNotificationDispatchProcessor;
  let deadLetterRepo: jest.Mocked<NotificationDeadLetterRepository>;
  let mockSmsProvider: any;
  let mockEmailProvider: any;
  let mockPushProvider: any;
  let mockWhatsappProvider: any;
  let mockUpdateStatusUseCase: any;
  let mockTriggerChannelFallbackUseCase: any;
  let mockDispatchRepo: any;
  let mockIdempotencyGuard: any;

  beforeEach(() => {
    deadLetterRepo = {
      create: jest.fn().mockResolvedValue(undefined),
    } as any;

    mockSmsProvider = {};
    mockEmailProvider = {};
    mockPushProvider = {};
    mockWhatsappProvider = {};
    mockUpdateStatusUseCase = { execute: jest.fn() };
    mockTriggerChannelFallbackUseCase = { execute: jest.fn() };
    mockDispatchRepo = { findAttemptByChannel: jest.fn() };
    mockIdempotencyGuard = { canProcess: jest.fn() };

    processor = new DeliverNotificationDispatchProcessor(
      mockSmsProvider,
      mockEmailProvider,
      mockPushProvider,
      mockWhatsappProvider,
      mockUpdateStatusUseCase,
      mockTriggerChannelFallbackUseCase,
      mockDispatchRepo,
      deadLetterRepo,
      mockIdempotencyGuard,
    );

    // Suppress logger for tests
    (processor as any).logger = new Logger();
    jest.spyOn((processor as any).logger, 'error').mockImplementation(() => {});
    jest.spyOn((processor as any).logger, 'warn').mockImplementation(() => {});
    jest.spyOn((processor as any).logger, 'log').mockImplementation(() => {});
  });

  describe('onFailed', () => {
    it('should create a dead letter record when job has exhausted all attempts', async () => {
      const job: Partial<Job> = {
        name: 'email',
        data: {
          dispatchId: 'disp-1',
          eventId: 'evt-1',
          userId: 'user-1',
          correlationId: 'corr-1',
          to: 'test@example.com',
          body: 'hello',
        },
        opts: { attempts: 3 },
        attemptsMade: 3,
      };
      const error = new Error('Permanent failure');

      await processor.onFailed(job as Job, error);

      expect(deadLetterRepo.create).toHaveBeenCalledWith({
        dispatchId: 'disp-1',
        eventId: 'evt-1',
        userId: 'user-1',
        channel: NotificationChannel.EMAIL,
        correlationId: 'corr-1',
        jobData: job.data,
        failureReason: 'Permanent failure',
        attemptsMade: 3,
      });
    });

    it('should NOT create a dead letter record when job has NOT exhausted all attempts', async () => {
      const job: Partial<Job> = {
        name: 'sms',
        data: {
          dispatchId: 'disp-2',
        },
        opts: { attempts: 3 },
        attemptsMade: 1,
      };
      const error = new Error('Transient failure');

      await processor.onFailed(job as Job, error);

      expect(deadLetterRepo.create).not.toHaveBeenCalled();
    });

    it('should log an error if DLQ creation fails (last resort fallback)', async () => {
      const job: Partial<Job> = {
        name: 'push',
        data: { dispatchId: 'disp-3' },
        opts: { attempts: 1 },
        attemptsMade: 1,
      };
      const originalError = new Error('Original failure');
      
      deadLetterRepo.create.mockRejectedValue(new Error('DB is down'));
      const loggerSpy = jest.spyOn((processor as any).logger, 'error');

      await processor.onFailed(job as Job, originalError);

      // We need to wait for the async catch block inside onFailed
      // since it's a 'void' call with .catch()
      await new Promise(resolve => setTimeout(resolve, 10));

      expect(loggerSpy).toHaveBeenCalledWith(
        expect.stringContaining('DLQ write failed for dispatch disp-3'),
        expect.objectContaining({ originalError: 'Original failure' })
      );
    });
  });
});
