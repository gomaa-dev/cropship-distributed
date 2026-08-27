import { ChannelDeliveryAttemptProps } from '../aggregates/channel-delivery-attempt.entity';
import { NotificationDispatchProps } from '../aggregates/notification-dispatch.aggregate';

export interface DispatchSummaryDto {
  id: string;
  userId: string;
  eventId: string;
  status: string;
  createdAt: Date;
}

export abstract class INotificationNotificationDispatchReadRepository {
  abstract findById(id: string): Promise<NotificationDispatchProps | null>;
  abstract findByEventId(eventId: string): Promise<NotificationDispatchProps | null>;
  abstract findByCorrelationId(correlationId: string): Promise<DispatchSummaryDto[]>;
  abstract findAttemptsByDispatchId(dispatchId: string): Promise<ChannelDeliveryAttemptProps[]>;
}


