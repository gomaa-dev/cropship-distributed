import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { ActivityLog } from '../../../domain/aggregates/activity-log.aggregate';
import { ActivityLogPersistenceMapper } from '../mappers/activity-log-persistence.mapper';

export class ActivityLogPersistenceStrategy extends BasePersistenceStrategy<
  ActivityLog,
  any,
  any,
  Prisma.ActivityLogCreateInput,
  Prisma.ActivityLogUpdateInput
> {
  toPrismaCreate(domain: ActivityLog): Prisma.ActivityLogCreateInput {
    return ActivityLogPersistenceMapper.toPersistence(domain);
  }

  /**
   * Audit records are immutable. Updates are not allowed.
   */
  toPrismaUpdateWithDiff(): Prisma.ActivityLogUpdateInput {
    return {};
  }
}



