import { NotificationChannel } from '@modules/notification/domain/enums/notification-channel.enum';
import { UpdateNotificationSettingsCommand } from '@modules/notification/domain/models/notification-settings.aggregate';

export class NotificationPreferenceRequestDto {
  eventCode: string;
  channel: NotificationChannel;
  enabled: boolean;
}

export class UpdateNotificationSettingsRequestDto {
  preferences?: NotificationPreferenceRequestDto[];
  quietHoursEnabled?: boolean;
  quietHoursStart?: number | null;
  quietHoursEnd?: number | null;
  timezone?: string;

  toCommand(): UpdateNotificationSettingsCommand {
    return {
      preferences: this.preferences,
      quietHoursEnabled: this.quietHoursEnabled,
      quietHoursStart: this.quietHoursStart,
      quietHoursEnd: this.quietHoursEnd,
      timezone: this.timezone,
    };
  }
}
