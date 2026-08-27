import { Logger } from '@nestjs/common';
import { AuditWriteFailureAlertService } from '@modules/audit/infra/services/audit-write-failure-alert.service';
import { AuditDeadLetterRepository } from '@modules/audit/infra/repos/audit-dead-letter.repository';

describe('Audit DLQ Creation (Behavioral)', () => {
  let alertService: AuditWriteFailureAlertService;
  let deadLetterRepo: jest.Mocked<AuditDeadLetterRepository>;

  beforeEach(() => {
    deadLetterRepo = {
      create: jest.fn().mockResolvedValue(undefined),
    } as any;

    alertService = new AuditWriteFailureAlertService(deadLetterRepo);

    // Suppress logger
    (alertService as any).logger = new Logger();
    jest.spyOn((alertService as any).logger, 'error').mockImplementation(() => {});
    jest.spyOn((alertService as any).logger, 'warn').mockImplementation(() => {});
  });

  describe('reportUnrecoverableFailure', () => {
    it('should create a dead letter record for critical audit failure and page on-call', async () => {
      const error = new Error('DB connection failed');
      const jobData = {
        payload: { aggregateId: 'user-1' },
        metadata: { eventId: 'evt-123', correlationId: 'corr-1' },
      };
      
      const loggerSpy = jest.spyOn((alertService as any).logger, 'error');

      await alertService.reportUnrecoverableFailure(error, {
        jobData,
        auditType: 'critical',
        eventType: 'USER_DELETED',
      });

      expect(deadLetterRepo.create).toHaveBeenCalledWith({
        eventId: 'evt-123',
        eventType: 'USER_DELETED',
        auditDimension: 'critical',
        correlationId: 'corr-1',
        jobData: jobData,
        failureReason: 'DB connection failed',
        attemptsMade: 3,
      });

      expect(loggerSpy).toHaveBeenCalledWith(
        expect.stringContaining('[critical] PAGING ON-CALL for unrecoverable audit failure.')
      );
    });

    it('should create a dead letter record for activity log failure but NOT page on-call', async () => {
      const error = new Error('Activity log failed');
      const jobData = {
        payload: { aggregateId: 'cart-1' },
        metadata: { eventId: 'evt-456' },
      };
      
      const loggerSpy = jest.spyOn((alertService as any).logger, 'error');

      await alertService.reportUnrecoverableFailure(error, {
        jobData,
        auditType: 'activity',
        eventType: 'CART_CREATED',
      });

      expect(deadLetterRepo.create).toHaveBeenCalled();
      expect(loggerSpy).not.toHaveBeenCalledWith(
        expect.stringContaining('PAGING ON-CALL')
      );
    });

    it('should log an error if DLQ creation fails', async () => {
      const error = new Error('Original fail');
      deadLetterRepo.create.mockRejectedValue(new Error('DLQ DB down'));
      const loggerSpy = jest.spyOn((alertService as any).logger, 'error');

      await alertService.reportUnrecoverableFailure(error, {
        jobData: {},
        auditType: 'security',
        eventType: 'LOGIN_FAILED',
      });

      expect(loggerSpy).toHaveBeenCalledWith(
        expect.stringContaining('DLQ write failed for audit event'),
        expect.any(Error)
      );
    });
  });
});
