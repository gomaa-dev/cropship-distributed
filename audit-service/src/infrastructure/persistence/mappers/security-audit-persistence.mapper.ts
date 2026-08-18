import { SecurityAuditEventType } from '@prisma/client';
import { SecurityAuditSchema } from 'generated/zod';

import { SecurityAudit } from '../../../domain/aggregates/security-audit.aggregate';
import { AuditId } from '../../../domain/value-objects/audit-id.vo';
import { Geolocation } from '../../../domain/value-objects/geolocation.vo';
import { IpAddress } from '../../../domain/value-objects/ip-address.vo';

export interface SecurityAuditPersistenceProps {
  id: string;
  eventType: SecurityAuditEventType;
  userId: string;
  timestamp: Date;
  ipAddress: string;
  geolocation: string | null;
  sessionId: string | null;
  deviceFingerprint: string | null;
  correlationId: string | null;
  metadata: Record<string, unknown> | null;
  expiresAt: Date;
  version: number;
}

export class SecurityAuditPersistenceMapper {
  static toDomain(raw: unknown): SecurityAudit {
    const validated = SecurityAuditSchema.parse(raw);
    const data = raw as {
      userAgent?: string;
      geolocation?: string;
      metadata?: Record<string, unknown>;
    };

    return SecurityAudit.rehydrate({
      id: AuditId.fromString(validated.id),
      eventType: validated.eventType as SecurityAuditEventType,
      userId: validated.userId,
      timestamp: validated.timestamp,
      ipAddress: IpAddress.create(validated.ipAddress),
      userAgent: data.userAgent || 'unknown',
      geolocation: validated.geolocation ? Geolocation.create(validated.geolocation) : null,
      sessionId: validated.sessionId ?? null,
      deviceFingerprint: validated.deviceFingerprint ?? null,
      correlationId: validated.correlationId ?? null,
      metadata: (validated.metadata as Record<string, unknown>) || {},
      expiresAt: validated.expiresAt,
      version: validated.version ?? 1,
    });
  }

  static toPersistence(domain: SecurityAudit): SecurityAuditPersistenceProps {
    return {
      id: domain.id.toString(),
      eventType: domain.eventType as SecurityAuditEventType,
      userId: domain.userId,
      timestamp: domain.timestamp,
      ipAddress: domain.ipAddress.toString(),
      geolocation: domain.geolocation?.toString() ?? null,
      sessionId: domain.sessionId,
      deviceFingerprint: domain.deviceFingerprint,
      correlationId: domain.correlationId,
      metadata: domain.metadata,
      expiresAt: domain.expiresAt,
      version: domain.version,
    };
  }
}

