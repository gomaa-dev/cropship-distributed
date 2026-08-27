import { UserId } from '@shared/domain/value-object/user-id.vo';

import { InAppNotification } from '../../../domain/aggregates/in-app-notification.entity';
import { DispatchId } from '../../../domain/aggregates/value-objects/dispatch-id.vo';
import { InAppNotificationId } from '../../../domain/aggregates/value-objects/in-app-notification-id.vo';

export interface InAppNotificationPersistenceProps {
  id: string;
  userId: string;
  dispatchId: string;
  eventCode: string;
  category: string;
  aggregateId: string | null;
  title: string;
  body: string;
  actionUrl: string | null;
  isRead: boolean;
  readAt: Date | null;
  dismissedAt: Date | null;
  expiresAt: Date;
  createdAt: Date;
}

export class InAppNotificationMapper {
  static toDomain(raw: any): InAppNotification {
    return InAppNotification.rehydrate({
      id: InAppNotificationId.fromString(raw.id),
      userId: UserId.fromString(raw.userId),
      dispatchId: DispatchId.fromString(raw.dispatchId),
      eventCode: raw.eventCode,
      category: raw.category,
      aggregateId: raw.aggregateId ?? null,
      title: raw.title,
      body: raw.body,
      actionUrl: raw.actionUrl,
      isRead: raw.isRead,
      readAt: raw.readAt,
      dismissedAt: raw.dismissedAt,
      expiresAt: raw.expiresAt,
      createdAt: raw.createdAt,
    });
  }

  static toPersistence(domain: InAppNotification): InAppNotificationPersistenceProps {
    return {
      id: domain.id.toString(),
      userId: domain.userId.value,
      dispatchId: domain.dispatchId.toString(),
      eventCode: domain.eventCode,
      category: domain.category,
      aggregateId: domain.aggregateId,
      title: domain.title,
      body: domain.body,
      actionUrl: domain.actionUrl,
      isRead: domain.isRead,
      readAt: domain.readAt,
      dismissedAt: domain.dismissedAt,
      expiresAt: domain.expiresAt,
      createdAt: domain.createdAt,
    };
  }
}


