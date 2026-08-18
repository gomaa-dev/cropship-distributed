import { CriticalAudit } from '../../domain/aggregates/critical-audit.aggregate';
import { CriticalAuditDto } from '../../application/dtos/responses/critical-audit.dto';

export class CriticalAuditDtoMapper {
  static toDto(domain: CriticalAudit): CriticalAuditDto {
    return {
      id: domain.id.toString(),
      eventType: domain.eventType,
      entityType: domain.entityType,
      entityId: domain.entityId,
      performedBy: domain.performedBy ?? undefined,
      timestamp: domain.timestamp,
      reason: domain.reason ?? undefined,
      correlationId: domain.correlationId ?? undefined,
      sessionId: domain.sessionId ?? undefined,
      previousHash: domain.hashChain.previousHash,
      currentHash: domain.hashChain.currentHash,
      encryptedPii: domain.encryptedPii,
    };
  }
}

