/* eslint-disable @typescript-eslint/unbound-method */
import { ProcessGdprErasureUseCase } from '@modules/audit/application/use-cases/process-gdpr-erasure.usecase';
import { RecordCriticalAuditUseCase } from '@modules/audit/application/use-cases/record-critical-audit.usecase';
import { ICriticalAuditRepository } from '@modules/audit/domain/contracts/critical-audit.repository.interface';

describe('ProcessGdprErasureUseCase Behavioral', () => {
  let useCase: ProcessGdprErasureUseCase;
  let recordCriticalAuditUseCase: jest.Mocked<RecordCriticalAuditUseCase>;
  let repository: jest.Mocked<ICriticalAuditRepository>;

  beforeEach(() => {
    repository = {} as any;
    recordCriticalAuditUseCase = {
      execute: jest.fn().mockResolvedValue(undefined),
    } as any;
    useCase = new ProcessGdprErasureUseCase(repository, recordCriticalAuditUseCase);
  });

  it('should record erasure request and completion', async () => {
    const command = {
      userId: 'user-123',
      performedBy: 'admin-1',
      reason: 'User request',
    };

    await useCase.execute(command);

    expect(recordCriticalAuditUseCase.execute).toHaveBeenCalledTimes(2);
    expect(recordCriticalAuditUseCase.execute).toHaveBeenNthCalledWith(1, expect.objectContaining({
      eventType: 'GDPR_ERASURE_REQUESTED',
      entityId: 'user-123',
    }));
    expect(recordCriticalAuditUseCase.execute).toHaveBeenNthCalledWith(2, expect.objectContaining({
      eventType: 'GDPR_ERASURE_COMPLETED',
      entityId: 'user-123',
    }));
  });
});
