import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { CriticalAuditRepository } from '@modules/audit/infra/repos/critical-audit.repository';
import { CriticalAuditPersistenceStrategy } from '@modules/audit/infra/mappers/critical-audit-persistence.strategy';
import { CriticalAudit } from '@modules/audit/domain/models/critical-audit.aggregate';

describe('CriticalAuditRepository Integration', () => {
  let repository: CriticalAuditRepository;
  let prisma: any;

  beforeEach(() => {
    prisma = PrismaTestClient.getClient();
    const strategy = new CriticalAuditPersistenceStrategy();
    repository = new CriticalAuditRepository(prisma, strategy);
  });

  it('should save and find critical audit records', async () => {
    const audit = CriticalAudit.create({
      eventType: 'USER_DELETED',
      entityType: 'USER',
      entityId: 'user-789',
      previousHash: '0'.repeat(64),
    });

    await repository.save(audit);

    const latest = await repository.findLatestByEntity('USER', 'user-789');
    expect(latest).toBeDefined();
    expect(latest?.id.toString()).toBe(audit.id.toString());
    expect(latest?.hashChain.currentHash).toBe(audit.hashChain.currentHash);
  });

  it('should maintain chain order when finding by entity', async () => {
    const audit1 = CriticalAudit.create({
      eventType: 'USER_ACTIVATED',
      entityType: 'USER',
      entityId: 'user-multi',
      previousHash: '0'.repeat(64),
    });
    await repository.save(audit1);

    const audit2 = CriticalAudit.create({
      eventType: 'USER_DEACTIVATED',
      entityType: 'USER',
      entityId: 'user-multi',
      previousHash: audit1.hashChain.currentHash,
    });
    await repository.save(audit2);

    const records = await repository.findByEntity('USER', 'user-multi');
    expect(records).toHaveLength(2);
    expect(records[0].hashChain.currentHash).toBe(audit1.hashChain.currentHash);
    expect(records[1].hashChain.currentHash).toBe(audit2.hashChain.currentHash);
    expect(records[1].hashChain.previousHash).toBe(records[0].hashChain.currentHash);
  });
});
