export abstract class INotificationAPI {
  /**
   * Create and dispatch a notification (legacy support/admin only).
   * Use domain events instead for new features.
   */
  abstract create(params: CreateNotificationParams): Promise<NotificationResult>;

  /**
   * Check if a notification was already sent for an event.
   */
  abstract wasDelivered(eventId: string, userId: string): Promise<boolean>;
}

export interface CreateNotificationParams {
  userId: string;
  type: string;
  title: string;
  message: string;
  priority?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationResult {
  dispatchId: string;
  status: string;
}
