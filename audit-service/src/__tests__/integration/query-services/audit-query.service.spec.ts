import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { AuditQueryService } from '@modules/audit/application/query-services/audit-query.service';
import { CriticalAuditRepository } from '@modules/audit/infra/repos/critical-audit.repository';
import { CriticalAuditPersistenceStrategy } from '@modules/audit/infra/mappers/critical-audit-persistence.strategy';
import { CriticalAudit } from '@modules/audit/domain/models/critical-audit.aggregate';
import { HashChainService } from '@modules/audit/domain/services/hash-chain.service';
import { TieredStorageConfig } from '@modules/audit/infra/config/tiered-storage.config';

describe('AuditQueryService Integration', () => {
  let queryService: AuditQueryService;
  let criticalRepository: CriticalAuditRepository;
  let prisma: any;

  beforeEach(() => {
    prisma = PrismaTestClient.getClient();
    const strategy = new CriticalAuditPersistenceStrategy();
    criticalRepository = new CriticalAuditRepository(prisma, strategy);
    const hashChainService = new HashChainService();
    const tieredStorageConfig = new TieredStorageConfig();
    queryService = new AuditQueryService(prisma, hashChainService, tieredStorageConfig);
  });

  it('should query critical audits with filters', async () => {
    const audit1 = CriticalAudit.create({
      eventType: 'USER_DELETED',
      entityType: 'USER',
      entityId: 'user-query-1',
      previousHash: '0'.repeat(64),
    });
    const audit2 = CriticalAudit.create({
      eventType: 'USER_RESTORED',
      entityType: 'USER',
      entityId: 'user-query-2',
      previousHash: '0'.repeat(64),
    });

    await criticalRepository.save(audit1);
    await criticalRepository.save(audit2);

    const result = await queryService.queryCriticalAudits({
      entityId: 'user-query-1',
      page: 1,
      limit: 10,
    });

    expect(result.total).toBe(1);
    expect(result.items[0].entityId).toBe('user-query-1');
  });
});
