import { Logger } from '@nestjs/common';
import { OutboxRelayService } from '../../outbox-relay.service';
import { OutboxDeadLetterRepository } from '../../outbox-dead-letter.repository';

describe('Outbox DLQ Creation (Behavioral)', () => {
  let relayService: OutboxRelayService;
  let deadLetterRepo: jest.Mocked<OutboxDeadLetterRepository>;
  let mockPrisma: any;
  let mockPublisher: any;
  let mockMetrics: any;
  let mockConfig: any;

  beforeEach(() => {
    deadLetterRepo = {
      create: jest.fn().mockResolvedValue(undefined),
    } as any;

    mockPrisma = {
      outboxEntity: {
        update: jest.fn().mockResolvedValue({}),
      },
    };
    mockPublisher = {};
    mockMetrics = {
      recordDeadLetter: jest.fn(),
      recordFailure: jest.fn(),
    };
    mockConfig = {
      get: jest.fn().mockImplementation((key, defaultValue) => defaultValue),
    };

    relayService = new OutboxRelayService(
      mockPrisma,
      mockPublisher,
      mockMetrics,
      mockConfig,
      deadLetterRepo,
    );

    // Suppress logger
    (relayService as any).logger = new Logger();
    jest.spyOn((relayService as any).logger, 'error').mockImplementation(() => {});
    jest.spyOn((relayService as any).logger, 'warn').mockImplementation(() => {});
  });

  describe('handleTaskFailure', () => {
    it('should create a dead letter record when attempts reach maxRetries', async () => {
      const task = {
        id: 'outbox-1',
        aggregateId: 'agg-1',
        aggregateType: 'customerEntity',
        type: 'UserRegistered',
        correlationId: 'corr-1',
        payload: { email: 'test@example.com' },
        attempts: 3, // maxRetries is 3 by default in mockConfig
        errorCount: 2,
      };
      const error = new Error('Broker connection failed');

      await (relayService as any).handleTaskFailure(task, error);

      expect(deadLetterRepo.create).toHaveBeenCalledWith({
        outboxId: 'outbox-1',
        aggregateId: 'agg-1',
        aggregateType: 'customerEntity',
        eventType: 'UserRegistered',
        correlationId: 'corr-1',
        payload: task.payload,
        failureReason: 'Broker connection failed',
        attemptsMade: 3,
      });

      expect(mockMetrics.recordDeadLetter).toHaveBeenCalledWith('UserRegistered');
    });

    it('should NOT create a dead letter record when attempts are below maxRetries', async () => {
      const task = {
        id: 'outbox-2',
        attempts: 1,
        maxRetries: 3,
      };
      const error = new Error('Transient error');

      await (relayService as any).handleTaskFailure(task, error);

      expect(deadLetterRepo.create).not.toHaveBeenCalled();
    });

    it('should log an error if DLQ creation fails', async () => {
      const task = {
        id: 'outbox-3',
        attempts: 3,
        payload: {},
      };
      const error = new Error('Original fail');
      deadLetterRepo.create.mockRejectedValue(new Error('DLQ DB down'));
      const loggerSpy = jest.spyOn((relayService as any).logger, 'error');

      await (relayService as any).handleTaskFailure(task, error);

      // Wait for async catch
      await new Promise(resolve => setTimeout(resolve, 10));

      expect(loggerSpy).toHaveBeenCalledWith(
        expect.stringContaining('DLQ write failed for outbox outbox-3'),
        expect.any(Error)
      );
    });
  });
});
