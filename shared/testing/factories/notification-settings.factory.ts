import { NotificationSettings } from '../../../modules/notification/internal/domain/models/notification-settings.aggregate';
import { UserId } from '../../domain/value-object/user-id.vo';
import { faker } from '../utils/faker';

export const createTestNotificationSettings = (
  overrides: Partial<{
    userId: string;
    quietHoursEnabled: boolean;
    timezone: string;
  }> = {},
): NotificationSettings => {
  const userId = overrides.userId 
    ? UserId.fromString(overrides.userId) 
    : UserId.fromString(faker.string.uuid());

  return NotificationSettings.create({
    userId,
    quietHoursEnabled: overrides.quietHoursEnabled ?? false,
    timezone: overrides.timezone ?? 'UTC',
    preferences: [],
  });
};
