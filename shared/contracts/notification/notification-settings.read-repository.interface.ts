import { NotificationChannel } from '../../enums/notification/notification-channel.enum';

export interface NotificationPreferenceDto {
  eventCode: string;
  channel: NotificationChannel;
  enabled: boolean;
}

export interface NotificationSettingsDto {
  id: string;
  userId: string;
  preferences: NotificationPreferenceDto[];
  quietHoursEnabled: boolean;
  quietHoursStart: number | null;
  quietHoursEnd: number | null;
  timezone: string;
  version: number;
}

export abstract class INotificationSettingsReadRepository {
  abstract findByUserId(userId: string): Promise<NotificationSettingsDto | null>;
}