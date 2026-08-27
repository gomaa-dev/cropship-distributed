import { UserId } from '@shared/domain/value-object/user-id.vo';
import { InAppNotification } from '../aggregates/in-app-notification.entity';
import { InAppNotificationId } from '../aggregates/value-objects/in-app-notification-id.vo';
import { DispatchId } from '../aggregates/value-objects/dispatch-id.vo';

export abstract class IInAppNotificationRepository {
  abstract save(notification: InAppNotification): Promise<void>;
  abstract findById(id: InAppNotificationId): Promise<InAppNotification | null>;
  abstract findByDispatchAndUser(
    dispatchId: DispatchId,
    userId: UserId,
  ): Promise<InAppNotification | null>;
  abstract findUnreadByUserId(userId: string): Promise<InAppNotification[]>;
  abstract findExpired(): Promise<InAppNotification[]>;
  abstract delete(id: InAppNotificationId): Promise<void>;
}


