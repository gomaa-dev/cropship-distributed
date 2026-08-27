import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { INotificationSettingsReadRepository } from '../../domain/contracts/notification-settings.read-repository.interface';
import { UpdateNotificationSettingsUseCase } from '../../application/use-cases/update-notification-settings.use-case';
import { UpdateNotificationSettingsRequestDto } from '@shared/dtos/notification/update-notification-settings.dto';

export interface NotificationSettingsUserPayload {
  userId: string;
}

@Controller()
export class NotificationSettingsGrpcController {
  constructor(
    private readonly readRepo: INotificationSettingsReadRepository,
    private readonly updateUseCase: UpdateNotificationSettingsUseCase,
  ) {}

  @GrpcMethod('NotificationService', 'NotificationSettingsGetSettings')
  async getSettings(data: NotificationSettingsUserPayload) {
    return this.readRepo.findByUserId(data.userId);
  }

  @GrpcMethod('NotificationService', 'NotificationSettingsUpdateSettings')
  async updateSettings(data: UpdateNotificationSettingsRequestDto & NotificationSettingsUserPayload) {
    return this.updateUseCase.execute(data.userId, {
      emailEnabled: data.emailEnabled,
      pushEnabled: data.pushEnabled,
      smsEnabled: data.smsEnabled,
      whatsappEnabled: data.whatsappEnabled,
      inAppEnabled: data.inAppEnabled,
      orderUpdates: data.orderUpdates,
      promotions: data.promotions,
      newsletter: data.newsletter,
    });
  }
}
