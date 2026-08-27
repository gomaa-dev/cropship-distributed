import { Prisma } from '@prisma/client';
import { NotificationDispatchEntitySchema } from 'generated/zod';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { DispatchStatus, NotificationPriority } from '@shared/domain/enums';

import { NotificationDispatch } from '../../../domain/aggregates/notification-dispatch.aggregate';
import { DispatchId } from '../../../domain/aggregates/value-objects/dispatch-id.vo';
import { TemplateId } from '../../../domain/aggregates/value-objects/template-id.vo';
import { ChannelDeliveryAttemptPersistenceMapper } from './channel-delivery-attempt-persistence.mapper';

export interface NotificationDispatchPersistenceProps {
  id: string;
  templateId: string | null;
  userId: string;
  eventId: string;
  aggregateId: string;
  idempotencyKey: string;
  correlationId: string;
  eventPayload: Prisma.InputJsonValue;
  hydratedTitle: string | null;
  hydratedBody: string | null;
  status: DispatchStatus;
  priority: NotificationPriority;
  scheduledFor: Date | null;
  createdAt: Date;
  completedAt: Date | null;
  version: number;
  deliveryAttempts: Prisma.ChannelDeliveryAttemptEntityCreateWithoutDispatchInput[];
}

export type DispatchWithRelations = Prisma.NotificationDispatchEntityGetPayload<{
  include: { deliveryAttempts: true };
}>;

/**
 * Maps between the Domain Aggregate and the Database Row (Entity).
 */
export class NotificationDispatchPersistenceMapper {
  /**
   * INBOUND: THE VALIDATION FIREWALL (Section IX, Rule 1)
   */
  static toDomain(raw: unknown): NotificationDispatch {
    // 1. Validate raw data from DB immediately
    const validated = NotificationDispatchEntitySchema.parse(raw);
    const withRelations = raw as DispatchWithRelations;

    // 2. Rehydrate using Smart VOs and explicit casting
    return NotificationDispatch.rehydrate({
      id: DispatchId.fromString(validated.id),
      templateId: validated.templateId ? TemplateId.fromString(validated.templateId) : null,
      userId: UserId.fromString(validated.userId),
      eventId: validated.eventId,
      aggregateId: (validated as any).aggregateId,
      idempotencyKey: (validated as any).idempotencyKey,
      correlationId: validated.correlationId,
      eventPayload: validated.eventPayload as Record<string, any>,
      hydratedTitle: validated.hydratedTitle ?? null,
      hydratedBody: validated.hydratedBody ?? null,
      status: validated.status as DispatchStatus,
      priority: validated.priority as NotificationPriority,
      scheduledFor: validated.scheduledFor ?? null,
      createdAt: validated.createdAt,
      completedAt: validated.completedAt ?? null,
      version: (validated as any).version ?? 1,
      deliveryAttempts:
        withRelations.deliveryAttempts?.map((a) =>
          ChannelDeliveryAttemptPersistenceMapper.toDomain(a),
        ) ?? [],
    });
  }

  /**
   * OUTBOUND: ENCAPSULATED EXTRACTION (Section IX, Rule 2)
   */
  static toPersistence(domain: NotificationDispatch): NotificationDispatchPersistenceProps {
    return {
      id: domain.id.toString(), // Unwrap VO
      templateId: domain.templateId?.toString() ?? null,
      userId: domain.userId.value,
      eventId: domain.eventId,
      aggregateId: domain.aggregateId,
      idempotencyKey: domain.idempotencyKey,
      correlationId: domain.correlationId,
      eventPayload: PrismaUtil.jsonObject(domain.eventPayload),
      hydratedTitle: domain.hydratedTitle,
      hydratedBody: domain.hydratedBody,
      status: domain.status,
      priority: domain.priority,
      scheduledFor: domain.scheduledFor,
      createdAt: domain.createdAt,
      completedAt: domain.completedAt,
      version: domain.version,
      deliveryAttempts: domain.deliveryAttempts.map((a) =>
        ChannelDeliveryAttemptPersistenceMapper.toPersistence(a),
      ),
    };
  }
}


