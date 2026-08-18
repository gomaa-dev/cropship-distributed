import { NotificationChannel } from '@shared/domain/enums';
import { ChannelDeliveryAttempt } from '../aggregates/channel-delivery-attempt.entity';
import { NotificationDispatch } from '../aggregates/notification-dispatch.aggregate';
import { DispatchId } from '../aggregates/value-objects/dispatch-id.vo';

/**
 * INotificationDispatchRepository (Write Repository)
 * Focus: Business Integrity and Aggregate state management
 */
export abstract class INotificationDispatchRepository {
  abstract save(dispatch: NotificationDispatch): Promise<void>;
  abstract findById(id: DispatchId): Promise<NotificationDispatch | null>;
  abstract findByEventId(eventId: string): Promise<NotificationDispatch | null>;
  abstract findByIdempotencyKey(idempotencyKey: string): Promise<NotificationDispatch | null>;

  // Delivery Attempt related (Write operations)
  abstract saveDeliveryAttempt(attempt: ChannelDeliveryAttempt): Promise<void>;

  /**
   * Atomic operation to ensure data consistency between attempt and dispatch status
   */
  abstract saveAttemptAndUpdateStatus(attempt: ChannelDeliveryAttempt): Promise<void>;

  abstract updateDispatchStatus(dispatchId: DispatchId): Promise<void>;

  abstract findAttemptByChannel(
    dispatchId: DispatchId,
    channel: NotificationChannel,
  ): Promise<ChannelDeliveryAttempt | null>;

  abstract findAttemptByProviderMessageId(
    providerMessageId: string,
  ): Promise<ChannelDeliveryAttempt | null>;

  /**
   * Loaded for state transition checks
   */
  abstract findAttemptsByDispatchId(dispatchId: DispatchId): Promise<ChannelDeliveryAttempt[]>;

  /**
   * Find attempts in a specific status that haven't been updated for a while.
   * Useful for triggering fallbacks or monitoring.
   */
  abstract findStaleAttempts(
    channel: NotificationChannel,
    status: string,
    olderThan: Date,
  ): Promise<ChannelDeliveryAttempt[]>;
}

