import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import { CriticalAudit } from '../../../domain/aggregates/critical-audit.aggregate';
import {
  CriticalAuditPersistenceMapper,
  CriticalAuditPersistenceProps,
} from '../mappers/critical-audit-persistence.mapper';

export class CriticalAuditPersistenceStrategy extends BasePersistenceStrategy<
  CriticalAudit,
  any,
  CriticalAuditPersistenceProps,
  Prisma.CriticalAuditCreateInput,
  Prisma.CriticalAuditUpdateInput
> {
  toPrismaCreate(domain: CriticalAudit): Prisma.CriticalAuditCreateInput {
    const props = CriticalAuditPersistenceMapper.toPersistence(domain);
    return {
      ...props,
      eventType: props.eventType,
      entityType: props.entityType,
      encryptedPii: PrismaUtil.jsonField(props.encryptedPii),
    };
  }

  /**
   * Audit records are immutable. Updates are not allowed.
   */
  toPrismaUpdateWithDiff(): Prisma.CriticalAuditUpdateInput {
    return {};
  }
}



