import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { BaseRepository } from '@shared/infra/persistence/base.repository';

import { IActivityLogRepository } from '../../../domain/contracts/activity-log.repository.interface';
import { ImmutabilityViolationException } from '../../../domain/exceptions/audit.exceptions';
import { ActivityLog, ActivityLogProps } from '../../../domain/aggregates/activity-log.aggregate';
import {
  ActivityLogPersistenceMapper,
  ActivityLogPersistenceProps,
} from '../mappers/activity-log-persistence.mapper';
import { ActivityLogPersistenceStrategy } from '../strategies/activity-log-persistence.strategy';

@Injectable()
export class ActivityLogRepository
  extends BaseRepository<
    ActivityLog,
    ActivityLogProps,
    ActivityLogPersistenceProps,
    ActivityLogPersistenceStrategy
  >
  implements IActivityLogRepository
{
  constructor(prisma: PrismaService, strategy: ActivityLogPersistenceStrategy) {
    super(prisma, strategy, 'activityLog');
  }

  override async save(log: ActivityLog): Promise<void> {
    const original = this.snapshots.get(log);
    if (original) {
      throw new ImmutabilityViolationException({ id: log.id.value });
    }
    return super.save(log);
  }

  protected trackState(log: ActivityLog): void {
    const props = ActivityLogPersistenceMapper.toPersistence(log);
    this.snapshots.set(log, props);
  }

  async findByUserId(userId: string): Promise<ActivityLog[]> {
    const raws = await this.prisma.activityLog.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
    });
    return raws.map((raw) => {
      const domain = ActivityLogPersistenceMapper.toDomain(raw);
      this.trackState(domain);
      return domain;
    });
  }

  async deleteExpired(before: Date): Promise<number> {
    const result = await this.prisma.activityLog.deleteMany({
      where: {
        expiresAt: { lt: before },
      },
    });
    return result.count;
  }
}


