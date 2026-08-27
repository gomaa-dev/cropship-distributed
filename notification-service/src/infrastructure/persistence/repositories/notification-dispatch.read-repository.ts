import { Injectable } from '@nestjs/common';
import { ChannelDeliveryAttemptEntity, NotificationDispatchEntity } from '@prisma/client';

import { DeliveryAttemptStatus, DispatchStatus, NotificationChannel, NotificationPriority } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { PrismaService } from '@shared/modules/database/prisma.service';

import {
  DispatchSummaryDto,
  INotificationNotificationDispatchReadRepository,
} from '../../../domain/contracts/notification-dispatch.read-repository.interface';
import { ChannelDeliveryAttemptProps } from '../../../domain/aggregates/channel-delivery-attempt.entity';
import { NotificationDispatchProps } from '../../../domain/aggregates/notification-dispatch.aggregate';
import { DispatchId } from '../../../domain/aggregates/value-objects/dispatch-id.vo';
import { TemplateId } from '../../../domain/aggregates/value-objects/template-id.vo';

@Injectable()
export class NotificationNotificationDispatchReadRepository implements INotificationNotificationDispatchReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<NotificationDispatchProps | null> {
    const raw = await this.prisma.notificationDispatchEntity.findUnique({
      where: { id },
    });
    return raw ? this.mapToDispatchProps(raw) : null;
  }

  async findByEventId(eventId: string): Promise<NotificationDispatchProps | null> {
    const raw = await this.prisma.notificationDispatchEntity.findFirst({
      where: { eventId },
    });
    return raw ? this.mapToDispatchProps(raw) : null;
  }

  async findByCorrelationId(correlationId: string): Promise<DispatchSummaryDto[]> {
    return this.prisma.notificationDispatchEntity.findMany({
      where: { correlationId },
      select: {
        id: true,
        userId: true,
        eventId: true,
        status: true,
        createdAt: true,
      },
    }) as any;
  }

  async findAttemptsByDispatchId(dispatchId: string): Promise<ChannelDeliveryAttemptProps[]> {
    const rawList = await this.prisma.channelDeliveryAttemptEntity.findMany({
      where: { dispatchId },
    });
    return rawList.map((raw) => this.mapToAttemptProps(raw));
  }

  private mapToDispatchProps(raw: NotificationDispatchEntity): NotificationDispatchProps {
    return {
      id: DispatchId.fromString(raw.id),
      templateId: raw.templateId ? TemplateId.fromString(raw.templateId) : null,
      userId: UserId.fromString(raw.userId),
      eventId: raw.eventId,
      aggregateId: (raw as any).aggregateId,
      idempotencyKey: raw.idempotencyKey,
      correlationId: raw.correlationId,
      eventPayload: raw.eventPayload as Record<string, any>,
      hydratedTitle: raw.hydratedTitle,

      hydratedBody: raw.hydratedBody,
      status: raw.status as DispatchStatus,
      priority: raw.priority as NotificationPriority,
      scheduledFor: raw.scheduledFor,
      createdAt: raw.createdAt,
      completedAt: raw.completedAt,
      version: (raw as any).version ?? 1,
      deliveryAttempts: [], // Not loaded here usually, but required by type
    };
  }

  private mapToAttemptProps(raw: ChannelDeliveryAttemptEntity): ChannelDeliveryAttemptProps {
    return {
      id: raw.id,
      dispatchId: DispatchId.fromString(raw.dispatchId),
      channel: raw.channel as NotificationChannel,
      status: raw.status as DeliveryAttemptStatus,
      attemptCount: raw.attemptCount,
      providerMessageId: raw.providerMessageId,
      errorCode: raw.errorCode,
      errorMessage: raw.errorMessage,
      lastAttemptAt: raw.lastAttemptAt,
      deliveredAt: raw.deliveredAt,
    };
  }
}

