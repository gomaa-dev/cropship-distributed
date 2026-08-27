import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { ActivityLogRepository } from '@modules/audit/infra/repos/activity-log.repository';
import { ActivityLogPersistenceStrategy } from '@modules/audit/infra/mappers/activity-log-persistence.strategy';
import { ActivityLog } from '@modules/audit/domain/models/activity-log.aggregate';

describe('ActivityLogRepository Integration', () => {
  let repository: ActivityLogRepository;
  let prisma: any;

  beforeEach(() => {
    prisma = PrismaTestClient.getClient();
    const strategy = new ActivityLogPersistenceStrategy();
    repository = new ActivityLogRepository(prisma, strategy);
  });

  it('should save and find activity log records', async () => {
    const log = ActivityLog.create({
      action: 'CART_CREATED',
      userId: 'user-act-1',
    });

    await repository.save(log);

    const records = await repository.findByUserId('user-act-1');
    expect(records).toHaveLength(1);
    expect(records[0].id.toString()).toBe(log.id.toString());
  });

  it('should delete expired records', async () => {
    const log = ActivityLog.create({
      action: 'ORDER_PLACED',
      userId: 'user-act-expired',
    });
    
    const expiredLog = ActivityLog.rehydrate({
      ...log.toObject(),
      expiresAt: new Date(Date.now() - 1000),
    });

    await repository.save(expiredLog);

    const deletedCount = await repository.deleteExpired(new Date());
    expect(deletedCount).toBe(1);

    const records = await repository.findByUserId('user-act-expired');
    expect(records).toHaveLength(0);
  });
});
