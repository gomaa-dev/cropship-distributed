import { Injectable } from '@nestjs/common';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { INotificationSettingsRepository } from '../../../domain/contracts/notification-settings.repository.interface';
import {
  NotificationSettings,
  NotificationSettingsProps,
} from '../../../domain/aggregates/notification-settings.aggregate';
import {
  NotificationSettingsPersistenceMapper,
  NotificationSettingsPersistenceProps,
} from '../mappers/settings-persistence.mapper';
import { NotificationSettingsPersistenceStrategy } from '../strategies/settings-persistence.strategy';

@Injectable()
export class NotificationSettingsRepository
  extends BaseRepository<
    NotificationSettings,
    NotificationSettingsProps,
    NotificationSettingsPersistenceProps,
    NotificationSettingsPersistenceStrategy
  >
  implements INotificationSettingsRepository
{
  constructor(prisma: PrismaService, strategy: NotificationSettingsPersistenceStrategy) {
    super(prisma, strategy, 'notificationSettingsEntity');
  }

  protected trackState(settings: NotificationSettings): void {
    const persistenceProps = NotificationSettingsPersistenceMapper.toPersistence(settings);
    this.snapshots.set(settings, persistenceProps);
  }

  async findByUserId(userId: UserId): Promise<NotificationSettings | null> {
    const raw = await this.prisma.notificationSettingsEntity.findUnique({
      where: { userId: userId.toString() },
      include: { preferences: true },
    });

    if (!raw) return null;

    const settings = NotificationSettingsPersistenceMapper.toDomain(raw);
    if (settings) {
      this.trackState(settings);
    }
    return settings;
  }

  override async save(settings: NotificationSettings): Promise<void> {
    await super.save(settings);
  }
}

