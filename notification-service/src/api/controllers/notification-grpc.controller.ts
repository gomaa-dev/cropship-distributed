// @ts-nocheck
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateNotificationDispatchUseCase, GetDispatchUseCase } from '../../application/use-cases/dispatch.use-cases';
import { CreateNotifTemplateUseCase } from '../../application/use-cases/template.use-cases';
import { UpdateNotificationSettingsUseCase } from '../../application/use-cases/settings.use-cases';
import { GetInboxUseCase } from '../../application/use-cases/inbox.use-cases';

@Controller()
export class NotificationGrpcController {
  constructor(
    private dispatch: CreateNotificationDispatchUseCase,
    private getDispatch: GetDispatchUseCase,
    private createTemplate: CreateNotifTemplateUseCase,
    private updateSettings: UpdateNotificationSettingsUseCase,
    private getInbox: GetInboxUseCase
  ) {}

  @GrpcMethod('NotificationService', 'DispatchNotification')
  async handleDispatchNotification(data: any) { return this.dispatch.execute(data); }

  @GrpcMethod('NotificationService', 'GetDispatch')
  async handleGetDispatch(data: any) { return this.getDispatch.execute(data); }

  @GrpcMethod('NotificationService', 'UpdateSettings')
  async handleUpdateSettings(data: any) { return this.updateSettings.execute(data); }

  @GrpcMethod('NotificationService', 'GetInbox')
  async handleGetInbox(data: any) { return this.getInbox.execute(data); }
}
