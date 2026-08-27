import { Injectable } from '@nestjs/common';

import { UserId } from '@shared/domain/value-object/user-id.vo';

import { INotificationSettingsRepository } from '../../domain/contracts/notification-settings.repository.interface';
import {
  NotificationSettings,
  UpdateNotificationSettingsCommand,
} from '../../domain/aggregates/notification-settings.aggregate';

@Injectable()
export class UpdateNotificationSettingsUseCase {
  constructor(private readonly settingsRepo: INotificationSettingsRepository) {}

  async execute(
    userId: string,
    command: UpdateNotificationSettingsCommand,
  ): Promise<NotificationSettings> {
    const userVO = UserId.fromString(userId);
    let settings = await this.settingsRepo.findByUserId(userVO);

    if (!settings) {
      settings = NotificationSettings.create({ userId: userVO });
    }

    settings.update(command);
    await this.settingsRepo.save(settings);

    return settings;
  }
}

