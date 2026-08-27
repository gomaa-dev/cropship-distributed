import { Injectable, Logger, Optional } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { NotificationChannel } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { INotificationDispatchRepository } from '../../domain/contracts/notification-dispatch.repository.interface';
import { INotificationSettingsRepository } from '../../domain/contracts/notification-settings.repository.interface';
import { INotificationTemplateRepository } from '../../domain/contracts/notification-template.repository.interface';
import { IUserProfileResolver } from '../../domain/contracts/user-profile-resolver.interface';
import {
  NotificationMissingDataException,
  NotificationTemplateNotFoundException,
} from '../../domain/exceptions/notification.exceptions';
import { NotificationDispatch } from '../../domain/aggregates/notification-dispatch.aggregate';
import { NotificationChannelResolutionService } from '../../infra/services/notification-channel-resolution.service';
import { DispatchNotificationCommand } from '../commands/dispatch-notification.command';
import { HydrateTemplateUseCase } from './hydrate-template.use-case';

@Injectable()
export class CreateNotificationDispatchUseCase {
  private readonly logger = new Logger(CreateNotificationDispatchUseCase.name);

  constructor(
    private readonly templateRepo: INotificationTemplateRepository,
    private readonly dispatchRepo: INotificationDispatchRepository,
    private readonly settingsRepo: INotificationSettingsRepository,
    private readonly profileResolver: IUserProfileResolver,
    private readonly hydrateUseCase: HydrateTemplateUseCase,
    private readonly channelResolutionService: NotificationChannelResolutionService,
    @Optional()
    private readonly prisma?: PrismaService,
  ) {}

  async execute(command: DispatchNotificationCommand): Promise<void> {
    this.logger.log({ eventCode: command.eventCode }, `Executing dispatch for event: ${command.eventCode}`);

    // 1. Resolve Template
    const template = await this.templateRepo.findByEventCode(command.eventCode);
    if (!template) {
      this.logger.warn({ eventCode: command.eventCode }, `Template not found for event code: ${command.eventCode}`);
      throw new NotificationTemplateNotFoundException({ eventCode: command.eventCode });
    }

    if (!template.isActive) {
      this.logger.warn({ eventCode: command.eventCode }, `Template for ${command.eventCode} is inactive. Skipping.`);
      return;
    }

    // Enrich payload with orderId/productId from aggregateId if they are missing
    const payload = { ...command.payload } as Record<string, any>;
    if (command.aggregateId) {
      if (!payload.orderId && (template.category === 'ORDERS' || template.category === 'PAYMENTS')) {
        payload.orderId = command.aggregateId;
      }
      if (!payload.productId && template.category === 'PRODUCTS') {
        payload.productId = command.aggregateId;
      }
      if (!payload.aggregateId) {
        payload.aggregateId = command.aggregateId;
      }
    }

    if (payload.orderId && !payload.orderNumber && this.prisma) {
      try {
        const order = await this.prisma.orderEntity.findUnique({
          where: { id: payload.orderId },
          select: { orderNumber: true },
        });
        if (order) {
          payload.orderNumber = order.orderNumber;
        }
      } catch (err) {
        this.logger.warn(`Failed to resolve orderNumber for orderId ${payload.orderId}: ${err}`);
      }
    }

    command = { ...command, payload } as any;

    // 2. Resolve Profile
    const profile = await this.profileResolver.resolve(command.userId);
    if (!profile) {
      this.logger.warn({ userId: command.userId.value }, `Profile not resolved for user ${command.userId.value}`);
      throw new NotificationMissingDataException({ userId: command.userId.value });
    }

    // Resolve the actual User ID (command.userId might be customerId/driverId/supplierId)
    const realUserId = UserId.fromString(profile.userId);

    // 3. Resolve User Settings (FR-005: Respect preferences)
    const settings = await this.settingsRepo.findByUserId(realUserId);

    // Ensure template.channels is not null
    const templateChannels = template.channels || [];
    const enabledChannels = templateChannels.filter(
      (channel) =>
        !settings || settings.isEnabled(command.eventCode, channel as NotificationChannel),
    );

    this.logger.log(
      {
        userId: realUserId.value,
        eventCode: command.eventCode,
        templateChannels,
        enabledChannels,
        deviceTokenCount: profile.deviceTokens?.length || 0,
      },
      `Channels evaluated for user ${realUserId.value}: enabled=[${enabledChannels.join(', ')}], deviceTokens=${profile.deviceTokens?.length || 0}`,
    );

    if (enabledChannels.length === 0) {
      this.logger.warn({ value: realUserId.value, eventCode: command.eventCode }, `No enabled channels for user ${realUserId.value} and event ${command.eventCode}`);
      return;
    }

    // 4. Resolve Locale and Hydrate Template Content
    const locale = profile.preferredLanguage || 'en';
    const translation = template.getTranslation(locale);

    if (!translation) {
      this.logger.error(
        {
          eventCode: command.eventCode,
          locale,
        },
        `No translation found for event ${command.eventCode} and locale ${locale}`,
      );
      return;
    }

    const hydrated = await this.hydrateUseCase.execute({
      titleTemplate: translation.title,
      bodyTemplate: translation.body,
      context: { ...command.payload, locale },
      actionUrlPattern: template.actionUrlPattern,
    });

    // Support for direct actionUrl/pathUrl in payload to simplify routing
    const finalActionUrl =
      command.payload.pathUrl || command.payload.actionUrl || hydrated.actionUrl || null;

    // 5. Create Dispatch Aggregate
    const idempotencyKey = `${command.eventId}:${realUserId.value}`;

    // Check for existing dispatch to handle idempotency (FR-010)
    const existingDispatch = await this.dispatchRepo.findByIdempotencyKey(idempotencyKey);
    if (existingDispatch) {
      this.logger.log({ idempotencyKey }, `Dispatch already exists for idempotency key ${idempotencyKey}. Skipping.`);
      return;
    }

    const dispatch = NotificationDispatch.create({
      templateId: template.id,
      userId: realUserId,
      eventId: command.eventId,
      aggregateId: command.aggregateId,
      idempotencyKey,
      correlationId: command.correlationId ?? '',
      eventPayload: command.payload,
      hydratedTitle: hydrated.title,
      hydratedBody: hydrated.body,
      priority: template.priority,
      scheduledFor: null,
    });

    // 5.5 Save initial dispatch state
    await this.dispatchRepo.save(dispatch);

    // 6. Route to Channels
    const hasWhatsApp = enabledChannels.includes(NotificationChannel.WHATSAPP);

    for (const channel of enabledChannels) {
      if (channel === NotificationChannel.SMS && hasWhatsApp) {
        this.logger.log({ value: realUserId.value }, `Skipping immediate SMS for user ${realUserId.value} - waiting for WhatsApp fallback.`);
        continue;
      }

      try {
        await this.channelResolutionService.routeToChannel(
          channel as NotificationChannel,
          profile,
          {
            title: hydrated.title,
            body: hydrated.body,
            actionUrl: finalActionUrl,
          },
          dispatch,
          command,
          template.category,
        );
      } catch (error: any) {
        this.logger.error(
          {
            channel,
            userId: realUserId.value,
            eventCode: command.eventCode,
            err: error instanceof Error ? error : new Error(String(error)),
          },
          `Failed to route to channel ${channel}`,
        );
      }
    }

    // 7. Persist Final Dispatch State
    await this.dispatchRepo.save(dispatch);
  }
}

