import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import { SecurityAudit } from '../../../domain/aggregates/security-audit.aggregate';
import { SecurityAuditPersistenceMapper } from '../mappers/security-audit-persistence.mapper';

export class SecurityAuditPersistenceStrategy extends BasePersistenceStrategy<
  SecurityAudit,
  any,
  any,
  Prisma.SecurityAuditCreateInput,
  Prisma.SecurityAuditUpdateInput
> {
  toPrismaCreate(domain: SecurityAudit): Prisma.SecurityAuditCreateInput {
    const props = SecurityAuditPersistenceMapper.toPersistence(domain);
    return {
      id: props.id,
      eventType: props.eventType,
      userId: props.userId,
      timestamp: props.timestamp,
      ipAddress: props.ipAddress,
      geolocation: props.geolocation,
      sessionId: props.sessionId,
      deviceFingerprint: props.deviceFingerprint,
      correlationId: props.correlationId,
      metadata: PrismaUtil.jsonObject(props.metadata),
      expiresAt: props.expiresAt,
      version: props.version,
    };
  }

  /**
   * Audit records are immutable. Updates are not allowed.
   */
  toPrismaUpdateWithDiff(): Prisma.SecurityAuditUpdateInput {
    return {};
  }
}



