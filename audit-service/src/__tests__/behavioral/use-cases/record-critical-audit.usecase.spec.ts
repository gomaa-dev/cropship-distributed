/* eslint-disable @typescript-eslint/unbound-method */
import { RecordCriticalAuditUseCase } from '@modules/audit/application/use-cases/record-critical-audit.usecase';
import { ICriticalAuditRepository } from '@modules/audit/domain/contracts/critical-audit.repository.interface';
import { CriticalAudit } from '@modules/audit/domain/models/critical-audit.aggregate';

describe('RecordCriticalAuditUseCase Behavioral', () => {
  let useCase: RecordCriticalAuditUseCase;
  let repository: jest.Mocked<ICriticalAuditRepository>;

  beforeEach(() => {
    repository = {
      save: jest.fn().mockResolvedValue(undefined),
      findLatestByEntity: jest.fn().mockResolvedValue(null),
      findByEntity: jest.fn(),
    } as any;
    useCase = new RecordCriticalAuditUseCase(repository);
  });

  it('should create and save a critical audit record with genesis hash if none exists', async () => {
    const command = {
      eventType: 'USER_DELETED',
      entityType: 'USER',
      entityId: 'user-1',
    };

    await useCase.execute(command);

    expect(repository.findLatestByEntity).toHaveBeenCalledWith('USER', 'user-1');
    expect(repository.save).toHaveBeenCalled();
    const savedAudit = repository.save.mock.calls[0][0] as CriticalAudit;
    expect(savedAudit.hashChain.previousHash).toBe('0'.repeat(64));
  });

  it('should chain hashes if a previous record exists', async () => {
    const existingAudit = CriticalAudit.create({
      eventType: 'USER_ACTIVATED',
      entityType: 'USER',
      entityId: 'user-1',
      previousHash: '0'.repeat(64),
    });
    repository.findLatestByEntity.mockResolvedValue(existingAudit);

    const command = {
      eventType: 'USER_DEACTIVATED',
      entityType: 'USER',
      entityId: 'user-1',
    };

    await useCase.execute(command);

    const savedAudit = repository.save.mock.calls[0][0] as CriticalAudit;
    expect(savedAudit.hashChain.previousHash).toBe(existingAudit.hashChain.currentHash);
  });
});
