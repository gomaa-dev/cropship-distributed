import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import {
  NotificationSettings,
  NotificationSettingsProps,
} from '../../../domain/aggregates/notification-settings.aggregate';
import {
  NotificationSettingsPersistenceMapper,
  NotificationSettingsPersistenceProps,
} from '../mappers/settings-persistence.mapper';

@Injectable()
export class NotificationSettingsPersistenceStrategy extends BasePersistenceStrategy<
  NotificationSettings,
  NotificationSettingsProps,
  NotificationSettingsPersistenceProps,
  Prisma.NotificationSettingsEntityCreateInput,
  Prisma.NotificationSettingsEntityUpdateInput
> {
  toPrismaCreate(domain: NotificationSettings): Prisma.NotificationSettingsEntityCreateInput {
    const props = NotificationSettingsPersistenceMapper.toPersistence(domain);

    return {
      id: props.id,
      quietHoursEnabled: props.quietHoursEnabled,
      quietHoursStart: props.quietHoursStart,
      quietHoursEnd: props.quietHoursEnd,
      timezone: props.timezone,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
      preferences: {
        create: props.preferences.map((p) => ({
          eventCode: p.eventCode,
          channel: p.channel,
          enabled: p.enabled,
        })),
      },
      user: { connect: { id: props.userId } },
    };
  }

  toPrismaUpdateWithDiff(
    domain: NotificationSettings,
    original: NotificationSettingsPersistenceProps,
  ): Prisma.NotificationSettingsEntityUpdateInput {
    const current = NotificationSettingsPersistenceMapper.toPersistence(domain);
    const update: Prisma.NotificationSettingsEntityUpdateInput = {};

    if (current.quietHoursEnabled !== original.quietHoursEnabled)
      update.quietHoursEnabled = current.quietHoursEnabled;
    if (current.quietHoursStart !== original.quietHoursStart)
      update.quietHoursStart = current.quietHoursStart;
    if (current.quietHoursEnd !== original.quietHoursEnd)
      update.quietHoursEnd = current.quietHoursEnd;
    if (current.timezone !== original.timezone) update.timezone = current.timezone;

    // For preferences, a simple way is to delete all and recreate
    update.preferences = {
      deleteMany: {},
      create: current.preferences.map((p) => ({
        eventCode: p.eventCode,
        channel: p.channel,
        enabled: p.enabled,
      })),
    };

    update.updatedAt = current.updatedAt;
    update.version = { increment: 1 };

    return update;
  }
}



