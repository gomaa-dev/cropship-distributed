import { UserId } from '@user/domain/value-objects/user-id.vo';

import { NotificationSettings } from '../aggregates/notification-settings.aggregate';

/**
 * INotificationSettingsRepository (Write Repository)
 * Purpose: Load, modify, and save NotificationSettings Aggregates
 */
export abstract class INotificationSettingsRepository {
  /**
   * Load notification settings for a user
   */
  abstract findByUserId(userId: UserId): Promise<NotificationSettings | null>;

  /**
   * Save aggregate state
   */
  abstract save(settings: NotificationSettings): Promise<void>;
}


