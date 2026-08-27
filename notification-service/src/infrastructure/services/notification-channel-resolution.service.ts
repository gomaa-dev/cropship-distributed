import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Queue } from 'bullmq';

import { COMMAND_QUEUES } from '@shared/config/event-routing.config';
import { NotificationChannel, NotificationPriority } from '@shared/domain/enums';

import { IInAppNotificationRepository } from '../../domain/contracts/in-app-notification.repository.interface';
import { InAppNotification } from '../../domain/aggregates/in-app-notification.entity';
import { NotificationDispatch } from '../../domain/aggregates/notification-dispatch.aggregate';
import { WHATSAPP_TEMPLATE_MAP } from '../../config/whatsapp-template.config';
import { DispatchNotificationCommand } from '../../application/commands/dispatch-notification.command';

@Injectable()
export class NotificationChannelResolutionService {
  private readonly logger = new Logger(NotificationChannelResolutionService.name);

  constructor(
    private readonly inAppRepo: IInAppNotificationRepository,
    @InjectQueue(COMMAND_QUEUES.NOTIFICATION_DISPATCH)
    private readonly dispatchQueue: Queue,
  ) {}

  async routeToChannel(
    channel: NotificationChannel,
    profile: any,
    content: { title: string; body: string; actionUrl: string | null },
    dispatch: NotificationDispatch,
    command: DispatchNotificationCommand,
    category: string | null,
  ): Promise<void> {
    if (channel === NotificationChannel.IN_APP) {
      // IN_APP is handled synchronously/locally
      const inApp = InAppNotification.create({
        userId: dispatch.userId,
        dispatchId: dispatch.id,
        eventCode: command.eventCode,
        title: content.title,
        body: content.body,
        actionUrl: content.actionUrl,
        category: category || 'SYSTEM',
        aggregateId: command.aggregateId,
      });
      await this.inAppRepo.save(inApp);
      dispatch.addDeliveryAttempt(channel);
      return;
    }

    if (channel === NotificationChannel.PUSH) {
      await this.routePushToAllDevices(
        profile,
        content,
        dispatch,
        command,
      );
      return;
    }

    if (channel === NotificationChannel.WHATSAPP) {
      const templateName = WHATSAPP_TEMPLATE_MAP[command.eventCode];
      if (!templateName) {
        this.logger.warn({ eventCode: command.eventCode }, `No WhatsApp template mapped for event ${command.eventCode}. Skipping.`);
        return;
      }

      const whatsappComponents = this.mapPayloadToWhatsAppComponents(command.eventCode, command.payload, profile);

      const target = command.payload?.driverPhone || profile.phoneNumber || null;
      if (!target) {
        this.logger.warn({ userId: profile.userId }, `No phone number for user ${profile.userId}. Skipping WhatsApp.`);
        return;
      }

      await this.dispatchQueue.add(
        'whatsapp',
        {
          dispatchId: dispatch.id.value,
          eventId: dispatch.eventId,
          userId: profile.userId,
          correlationId: command.correlationId || '',
          to: target,
          whatsappTemplate: templateName,
          whatsappLanguage: profile.preferredLanguage === 'ar' ? 'ar' : 'en_US',
          whatsappComponents,
          eventCode: command.eventCode,
        },
        {
          priority: this.mapPriority(dispatch.priority),
          attempts: 3,
          backoff: { type: 'exponential', delay: 5000 },
        },
      );

      dispatch.addDeliveryAttempt(channel);
      return;
    }

    const target = this.resolveTarget(channel, profile, command.payload);
    if (!target) return;

    const metadata = this.extractMetadata(command);
    metadata['dispatchId'] = dispatch.id.value;

    await this.dispatchQueue.add(
      channel.toLowerCase(),
      {
        dispatchId: dispatch.id.value,
        eventId: dispatch.eventId,
        userId: profile.userId,
        correlationId: command.correlationId || '',
        to: target,
        title: content.title,
        body: content.body,
        actionUrl: content.actionUrl,
        eventCode: command.eventCode,
        metadata,
      },
      {
        priority: this.mapPriority(dispatch.priority),
        attempts: 3,
        backoff: { type: 'exponential', delay: 5000 },
      },
    );

    dispatch.addDeliveryAttempt(channel);
  }

  resolveTarget(channel: NotificationChannel, profile: any, payload?: any): string | null {
    switch (channel) {
      case NotificationChannel.EMAIL:
        return profile.email || null;
      case NotificationChannel.SMS:
        return payload?.driverPhone || profile.phoneNumber || null;
      default:
        return null;
    }
  }

  extractMetadata(command: DispatchNotificationCommand): Record<string, string> {
    const metadata: Record<string, string> = {};

    // 1. Extract from payload (ID-like fields)
    Object.entries(command.payload).forEach(([key, value]) => {
      if (
        key.toLowerCase().endsWith('id') &&
        (typeof value === 'string' || typeof value === 'number')
      ) {
        metadata[key] = String(value);
      }
    });

    // 2. Always include aggregateId
    if (command.aggregateId) {
      metadata['aggregateId'] = command.aggregateId;
    }

    return metadata;
  }

  mapPriority(priority: NotificationPriority): number {
    switch (priority) {
      case NotificationPriority.HIGH:
        return 1;
      case NotificationPriority.NORMAL:
        return 5;
      case NotificationPriority.LOW:
        return 10;
      default:
        return 5;
    }
  }

  private async routePushToAllDevices(
    profile: any,
    content: { title: string; body: string; actionUrl: string | null },
    dispatch: NotificationDispatch,
    command: DispatchNotificationCommand,
  ): Promise<void> {
    const tokens = profile.deviceTokens || [];
    if (tokens.length === 0) {
      this.logger.warn(
        { userId: profile.userId, eventCode: command.eventCode },
        `No device tokens registered for user ${profile.userId}. Skipping PUSH channel.`,
      );
      return;
    }

    this.logger.log(
      { userId: profile.userId, tokenCount: tokens.length },
      `Queueing ${tokens.length} push notification job(s) for user ${profile.userId}`,
    );

    const metadata = this.extractMetadata(command);
    metadata['dispatchId'] = dispatch.id.value;

    await Promise.all(
      tokens.map((token: string) =>
        this.dispatchQueue.add(
          'push',
          {
            dispatchId: dispatch.id.value,
            eventId: dispatch.eventId,
            userId: profile.userId,
            correlationId: command.correlationId || '',
            to: token,
            title: content.title,
            body: content.body,
            actionUrl: content.actionUrl,
            eventCode: command.eventCode,
            metadata,
          },
          {
            priority: this.mapPriority(dispatch.priority),
            attempts: 3,
            backoff: { type: 'exponential', delay: 5000 },
          },
        ),
      ),
    );

    dispatch.addDeliveryAttempt(NotificationChannel.PUSH);
  }

  private mapPayloadToWhatsAppComponents(eventCode: string, payload: any, profile: any): any[] {
    if (eventCode === 'OrderPaymentLinkGenerated') {
      return [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: profile.fullName || profile.firstName || 'Customer' },
            { type: 'text', text: payload.orderNumber },
            { type: 'text', text: payload.paymentLink },
          ],
        },
      ];
    }
    
    if (eventCode === 'DriverPaymentWaitInstruction') {
      return [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: payload.orderNumber },
          ],
        },
      ];
    }

    if (eventCode === 'DriverPaymentConfirmedInstruction') {
      return [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: payload.orderNumber },
          ],
        },
      ];
    }

    if (eventCode === 'DriverReleaseCargoNotification' || eventCode === 'DriverReturnCargoNotification') {
      return [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: payload.orderNumber },
          ],
        },
      ];
    }

    return [];
  }
}
