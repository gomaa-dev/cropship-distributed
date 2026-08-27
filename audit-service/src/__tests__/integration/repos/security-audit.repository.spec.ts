import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { SecurityAuditRepository } from '@modules/audit/infra/repos/security-audit.repository';
import { SecurityAuditPersistenceStrategy } from '@modules/audit/infra/mappers/security-audit-persistence.strategy';
import { SecurityAudit } from '@modules/audit/domain/models/security-audit.aggregate';
import { IpAddress } from '@modules/audit/domain/value-objects/ip-address.vo';

describe('SecurityAuditRepository Integration', () => {
  let repository: SecurityAuditRepository;
  let prisma: any;

  beforeEach(() => {
    prisma = PrismaTestClient.getClient();
    const strategy = new SecurityAuditPersistenceStrategy();
    repository = new SecurityAuditRepository(prisma, strategy);
  });

  it('should save and find security audit records', async () => {
    const audit = SecurityAudit.create({
      eventType: 'LOGIN_FAILED',
      userId: 'user-sec-1',
      ipAddress: IpAddress.create('1.1.1.1'),
      userAgent: 'test-agent',
    });

    await repository.save(audit);

    const records = await repository.findByUserId('user-sec-1');
    expect(records).toHaveLength(1);
    expect(records[0].id.toString()).toBe(audit.id.toString());
  });

  it('should delete expired records', async () => {
    const audit = SecurityAudit.create({
      eventType: 'SUSPICIOUS_ACTIVITY',
      userId: 'user-sec-expired',
      ipAddress: IpAddress.create('2.2.2.2'),
      userAgent: 'test-agent',
    });
    
    // Manually set expiry to the past
    const expiredAudit = SecurityAudit.rehydrate({
      ...audit.toObject(),
      expiresAt: new Date(Date.now() - 1000),
    });

    await repository.save(expiredAudit);

    const deletedCount = await repository.deleteExpired(new Date());
    expect(deletedCount).toBe(1);

    const records = await repository.findByUserId('user-sec-expired');
    expect(records).toHaveLength(0);
  });
});
