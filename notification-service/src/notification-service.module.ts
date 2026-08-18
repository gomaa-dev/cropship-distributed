import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PrismaService } from './shared/prisma/prisma.service';
import { NotificationGrpcController } from './api/controllers/notification-grpc.controller';
import { NotificationEventConsumer } from './infrastructure/kafka/consumers/notification-event.consumer';
import { NotificationDispatchSchema } from './infrastructure/persistence/schemas/notification-dispatch.schema';
import { NotificationTemplateSchema } from './infrastructure/persistence/schemas/notification-template.schema';
import { NotificationSettingsSchema } from './infrastructure/persistence/schemas/notification-settings.schema';
import { InAppNotificationSchema } from './infrastructure/persistence/schemas/in-app-notification.schema';
import { OutboxEventSchema } from './infrastructure/persistence/schemas/outbox-event.schema';
import { NotificationDispatchRepository } from './infrastructure/persistence/repositories/notification-dispatch.repository';
import { NotificationTemplateRepository } from './infrastructure/persistence/repositories/notification-template.repository';
import { NotificationSettingsRepository } from './infrastructure/persistence/repositories/notification-settings.repository';
import { InAppNotificationRepository } from './infrastructure/persistence/repositories/in-app-notification.repository';
import { NotificationReadRepository } from './infrastructure/persistence/repositories/notification-read.repository';
import { TemplateReadRepository } from './infrastructure/persistence/repositories/template-read.repository';
import { DispatchReadRepository } from './infrastructure/persistence/repositories/dispatch-read.repository';

import {
  NOTIFICATION_READ_REPO_TOKEN,
  TEMPLATE_READ_REPO_TOKEN,
  DISPATCH_READ_REPO_TOKEN,
  SETTINGS_READ_REPO_TOKEN,
  NOTIFICATION_REPO_TOKEN,
  TEMPLATE_REPO_TOKEN,
  DISPATCH_REPO_TOKEN,
  SETTINGS_REPO_TOKEN,
} from './domain/contracts/repository-tokens';

import { CreateNotificationDispatchUseCase, GetDispatchUseCase, UpdateDispatchStatusUseCase, GetDispatchesByCorrelationUseCase } from './application/use-cases/dispatch.use-cases';
import { CreateNotifTemplateUseCase, UpdateNotificationTemplateUseCase, GetNotifTemplateByEventUseCase, ListNotifTemplateUseCase, HydrateTemplateUseCase } from './application/use-cases/template.use-cases';
import { UpdateNotificationSettingsUseCase } from './application/use-cases/settings.use-cases';
import { GetInboxUseCase, MarkNotificationReadUseCase, MarkAllReadUseCase, DismissNotificationUseCase, GetUnreadCountUseCase, CleanupExpiredUseCase } from './application/use-cases/inbox.use-cases';
import { TriggerChannelFallbackUseCase, HandleWhatsappWebhookUseCase } from './application/use-cases/channels.use-cases';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/cropship-notification'),
    MongooseModule.forFeature([
      { name: 'NotificationDispatch', schema: NotificationDispatchSchema },
      { name: 'NotificationTemplate', schema: NotificationTemplateSchema },
      { name: 'NotificationSettings', schema: NotificationSettingsSchema },
      { name: 'InAppNotification', schema: InAppNotificationSchema },
      { name: 'OutboxEvent', schema: OutboxEventSchema },
    ])
  ],
  controllers: [NotificationGrpcController, NotificationEventConsumer],
  providers: [
    PrismaService,
    NotificationEventConsumer,
    { provide: DISPATCH_REPO_TOKEN, useClass: NotificationDispatchRepository },
    { provide: 'INotificationDispatchRepository', useClass: NotificationDispatchRepository },
    { provide: TEMPLATE_REPO_TOKEN, useClass: NotificationTemplateRepository },
    { provide: 'INotificationTemplateRepository', useClass: NotificationTemplateRepository },
    { provide: SETTINGS_REPO_TOKEN, useClass: NotificationSettingsRepository },
    { provide: 'INotificationSettingsRepository', useClass: NotificationSettingsRepository },
    { provide: NOTIFICATION_REPO_TOKEN, useClass: InAppNotificationRepository },
    { provide: 'IInAppNotificationRepository', useClass: InAppNotificationRepository },
    { provide: NOTIFICATION_READ_REPO_TOKEN, useClass: NotificationReadRepository },
    { provide: TEMPLATE_READ_REPO_TOKEN, useClass: TemplateReadRepository },
    { provide: DISPATCH_READ_REPO_TOKEN, useClass: DispatchReadRepository },
    CreateNotificationDispatchUseCase, UpdateDispatchStatusUseCase, GetDispatchUseCase, GetDispatchesByCorrelationUseCase,
    CreateNotifTemplateUseCase, UpdateNotificationTemplateUseCase, GetNotifTemplateByEventUseCase, ListNotifTemplateUseCase, HydrateTemplateUseCase,
    UpdateNotificationSettingsUseCase,
    GetInboxUseCase, MarkNotificationReadUseCase, MarkAllReadUseCase, DismissNotificationUseCase, GetUnreadCountUseCase, CleanupExpiredUseCase,
    TriggerChannelFallbackUseCase, HandleWhatsappWebhookUseCase
  ],
})
export class NotificationServiceModule {}
