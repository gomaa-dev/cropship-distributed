import { Logger } from '@nestjs/common';
import { NotificationSettingsEntitySchema } from 'generated/zod';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { NotificationChannel } from '../../../domain/enums/notification-channel.enum';
import {
  NotificationPreferenceProps,
  NotificationSettings,
} from '../../../domain/aggregates/notification-settings.aggregate';
import { SettingsId } from '../../../domain/aggregates/value-objects/settings-id.vo';

export interface NotificationSettingsPersistenceProps {
  id: string;
  userId: string;

  preferences: NotificationPreferenceProps[];

  quietHoursEnabled: boolean;
  quietHoursStart: number | null;
  quietHoursEnd: number | null;
  timezone: string;

  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class NotificationSettingsPersistenceMapper {
  private static readonly logger = new Logger(NotificationSettingsPersistenceMapper.name);

  static toDomain(raw: any): NotificationSettings | null {
    try {
      if (!raw) return null;

      const validated = NotificationSettingsEntitySchema.parse(raw);

      return NotificationSettings.rehydrate({
        id: SettingsId.fromString(validated.id),
        userId: UserId.fromString(validated.userId),
        preferences: (raw.preferences || []).map((p: any) => ({
          eventCode: p.eventCode,
          channel: p.channel as NotificationChannel,
          enabled: p.enabled,
        })),
        quietHoursEnabled: validated.quietHoursEnabled,
        quietHoursStart: validated.quietHoursStart,
        quietHoursEnd: validated.quietHoursEnd,
        timezone: (validated as any).timezone || 'UTC',
        createdAt: validated.createdAt,
        updatedAt: validated.updatedAt,
        version: validated.version,
      });
    } catch (error) {
      this.logger.error(
        {
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Failed to hydrate NotificationSettings domain entity',
      );
      throw error;
    }
  }

  static toPersistence(domain: NotificationSettings): NotificationSettingsPersistenceProps {
    return {
      id: domain.id.value,
      userId: domain.userId.value,
      preferences: domain.preferences,
      quietHoursEnabled: domain.quietHoursEnabled,
      quietHoursStart: domain.quietHoursStart,
      quietHoursEnd: domain.quietHoursEnd,
      timezone: domain.timezone,
      createdAt: domain.createdAt,
      updatedAt: domain.updatedAt,
      version: domain.version,
    };
  }
}


