import { CriticalAudit } from '@modules/audit/domain/models/critical-audit.aggregate';
import { CriticalAuditPersistenceMapper } from '@modules/audit/infra/mappers/critical-audit-persistence.mapper';

describe('CriticalAuditPersistenceMapper', () => {
  it('should map domain aggregate to prisma data', () => {
    const audit = CriticalAudit.create({
      eventType: 'USER_RESTORED',
      entityType: 'USER',
      entityId: 'user-abc',
      previousHash: '0'.repeat(64),
    });

    const prismaData = CriticalAuditPersistenceMapper.toPersistence(audit);

    expect(prismaData.id).toBe(audit.id.toString());
    expect(prismaData.eventType).toBe(audit.eventType);
    expect(prismaData.previousHash).toBe(audit.hashChain.previousHash);
    expect(prismaData.currentHash).toBe(audit.hashChain.currentHash);
  });

  it('should map prisma data to domain aggregate', () => {
    const raw = {
      id: '00000000-0000-0000-0000-000000000000',
      eventType: 'USER_DELETED',
      entityType: 'USER',
      entityId: 'user-123',
      performedBy: 'admin',
      timestamp: new Date(),
      reason: 'testing',
      correlationId: 'corr-1',
      sessionId: 'sess-1',
      previousHash: '0'.repeat(64),
      currentHash: 'a'.repeat(64),
      encryptedPii: null,
      piiKeyId: null,
      version: 1,
    };

    const domain = CriticalAuditPersistenceMapper.toDomain(raw as any);

    expect(domain.id.toString()).toBe(raw.id);
    expect(domain.hashChain.currentHash).toBe(raw.currentHash);
    expect(domain.timestamp).toEqual(raw.timestamp);
  });
});
