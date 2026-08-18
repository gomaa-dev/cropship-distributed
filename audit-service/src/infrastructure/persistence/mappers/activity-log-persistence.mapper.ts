import { ActivityLogSchema, ActivityLog as ActivityLogPersistence } from 'generated/zod';
import { ActivityLog } from '../../../domain/aggregates/activity-log.aggregate';
import { AuditId } from '../../../domain/value-objects/audit-id.vo';

export interface ActivityLogPersistenceProps {
  id: string;
  action: string;
  userId: string | null;
  timestamp: Date;
  correlationId: string | null;
  sessionId: string | null;
  expiresAt: Date;
  version: number;
}

export class ActivityLogPersistenceMapper {
  static toDomain(raw: unknown): ActivityLog {
    const validated = ActivityLogSchema.parse(raw);
    
    return ActivityLog.rehydrate({
      id: AuditId.fromString(validated.id),
      action: validated.action,
      userId: validated.userId ?? null,
      timestamp: validated.timestamp,
      correlationId: validated.correlationId ?? null,
      sessionId: validated.sessionId ?? null,
      expiresAt: validated.expiresAt,
      version: validated.version ?? 1,
    });
  }

  static toPersistence(domain: ActivityLog): ActivityLogPersistenceProps {
    return {
      id: domain.id.toString(),
      action: domain.action,
      userId: domain.userId,
      timestamp: domain.timestamp,
      correlationId: domain.correlationId,
      sessionId: domain.sessionId,
      expiresAt: domain.expiresAt,
      version: domain.version,
    };
  }
}

