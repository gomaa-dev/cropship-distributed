import { ActivityLog } from '../../domain/aggregates/activity-log.aggregate';
import { ActivityLogDto } from '../../application/dtos/responses/activity-log.dto';

export class ActivityLogDtoMapper {
  static toDto(domain: ActivityLog): ActivityLogDto {
    return {
      id: domain.id.toString(),
      action: domain.action,
      userId: domain.userId ?? undefined,
      timestamp: domain.timestamp,
      correlationId: domain.correlationId ?? undefined,
      sessionId: domain.sessionId ?? undefined,
      expiresAt: domain.expiresAt,
    };
  }
}

