import { SecurityAudit } from '../../domain/aggregates/security-audit.aggregate';
import { SecurityAuditDto } from '../../application/dtos/responses/security-audit.dto';

export class SecurityAuditDtoMapper {
  static toDto(domain: SecurityAudit): SecurityAuditDto {
    return {
      id: domain.id.toString(),
      eventType: domain.eventType,
      userId: domain.userId,
      timestamp: domain.timestamp,
      ipAddress: domain.ipAddress.toString(),
      geolocation: domain.geolocation?.toString(),
      sessionId: domain.sessionId ?? undefined,
      deviceFingerprint: domain.deviceFingerprint ?? undefined,
      correlationId: domain.correlationId ?? undefined,
      metadata: domain.metadata,
      expiresAt: domain.expiresAt,
    };
  }
}

