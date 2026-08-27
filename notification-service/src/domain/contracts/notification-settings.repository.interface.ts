import { UserId } from '@shared/domain/value-object/user-id.vo';

import { NotificationSettings } from '../models/notification-settings.aggregate';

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
