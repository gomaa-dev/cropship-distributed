import { Injectable, Inject } from '@nestjs/common';
import { INotificationSettingsRepository } from '../../domain/contracts/notification-settings.repository.interface';
import { SETTINGS_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { NotificationSettings } from '../../domain/aggregates/notification-settings.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UpdateNotificationSettingsUseCase {
  constructor(
    @Inject(SETTINGS_REPO_TOKEN) private readonly repo: INotificationSettingsRepository,
  ) {}

  async execute(dto: { userId: string; emailEnabled?: boolean; smsEnabled?: boolean; pushEnabled?: boolean; whatsappEnabled?: boolean }) {
    let settings = await this.repo.findByUserId(dto.userId);
    if (!settings) {
      settings = new NotificationSettings({
        id: uuidv4(),
        userId: dto.userId,
        emailEnabled: dto.emailEnabled ?? true,
        smsEnabled: dto.smsEnabled ?? true,
        pushEnabled: dto.pushEnabled ?? true,
        whatsappEnabled: dto.whatsappEnabled ?? true,
        quietHoursStart: null,
        quietHoursEnd: null,
        categoryPreferences: [],
      });
    } else {
      if (dto.emailEnabled !== undefined) settings.emailEnabled = dto.emailEnabled;
      if (dto.smsEnabled !== undefined) settings.smsEnabled = dto.smsEnabled;
      if (dto.pushEnabled !== undefined) settings.pushEnabled = dto.pushEnabled;
      if (dto.whatsappEnabled !== undefined) settings.whatsappEnabled = dto.whatsappEnabled;
    }
    await this.repo.save(settings);
    return settings;
  }
}

