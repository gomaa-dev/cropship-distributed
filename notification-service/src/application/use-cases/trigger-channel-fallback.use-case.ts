import { Injectable, Logger } from '@nestjs/common';
import { NotificationChannel } from '@shared/domain/enums';

import { INotificationDispatchRepository } from '../../domain/contracts/notification-dispatch.repository.interface';
import { INotificationTemplateRepository } from '../../domain/contracts/notification-template.repository.interface';
import { IUserProfileResolver } from '../../domain/contracts/user-profile-resolver.interface';
import { DispatchId } from '../../domain/aggregates/value-objects/dispatch-id.vo';
import { NotificationChannelResolutionService } from '../../infra/services/notification-channel-resolution.service';
import { HydrateTemplateUseCase } from './hydrate-template.use-case';

@Injectable()
export class TriggerChannelFallbackUseCase {
  private readonly logger = new Logger(TriggerChannelFallbackUseCase.name);

  constructor(
    private readonly dispatchRepo: INotificationDispatchRepository,
    private readonly templateRepo: INotificationTemplateRepository,
    private readonly profileResolver: IUserProfileResolver,
    private readonly hydrateUseCase: HydrateTemplateUseCase,
    private readonly channelResolutionService: NotificationChannelResolutionService,
  ) {}

  /**
   * Triggers a fallback channel if the primary one fails.
   * Currently used to trigger SMS if WhatsApp fails.
   */
  async execute(dispatchId: string, failedChannel: NotificationChannel): Promise<void> {
    if (failedChannel !== NotificationChannel.WHATSAPP) return;

    this.logger.log({ failedChannel, dispatchId }, `Triggering fallback for failed ${failedChannel} on dispatch ${dispatchId}`);

    const idVO = DispatchId.fromString(dispatchId);
    const dispatch = await this.dispatchRepo.findById(idVO);
    if (!dispatch || !dispatch.templateId) return;

    // 1. Check if SMS is already attempted or if it was the failed channel
    if (dispatch.hasAttempted(NotificationChannel.SMS)) {
      this.logger.debug({ dispatchId }, `SMS already attempted for dispatch ${dispatchId}, skipping fallback.`);
      return;
    }

    // 2. Load Template to check if SMS is an enabled channel
    const template = await this.templateRepo.findById(dispatch.templateId);
    if (!template || !template.supportsChannel(NotificationChannel.SMS)) {
      this.logger.debug(`SMS fallback not configured for template ${template?.name}, skipping.`);
      return;
    }

    // 3. Resolve Profile
    const profile = await this.profileResolver.resolve(dispatch.userId);
    if (!profile) return;

    // 4. Recalculate hydrated content
    const translation = template.getTranslation(profile.preferredLanguage || 'en');
    if (!translation) return;

    const hydrated = await this.hydrateUseCase.execute({
      titleTemplate: translation.title,
      bodyTemplate: translation.body,
      context: { ...dispatch.eventPayload, locale: profile.preferredLanguage || 'en' },
      actionUrlPattern: template.actionUrlPattern,
    });

    // 5. Route to SMS via shared resolution service
    await this.channelResolutionService.routeToChannel(
      NotificationChannel.SMS,
      profile,
      {
        title: hydrated.title,
        body: hydrated.body,
        actionUrl: hydrated.actionUrl ?? null,
      },
      dispatch,
      {
        eventId: dispatch.eventId,
        eventCode: template.eventCode,
        aggregateId: dispatch.aggregateId || '',
        userId: dispatch.userId,
        payload: dispatch.eventPayload,
        correlationId: dispatch.correlationId,
      },
      template.category,
    );

    // 6. Save updated dispatch
    await this.dispatchRepo.save(dispatch);
    this.logger.log({ dispatchId }, `SMS fallback queued for dispatch ${dispatchId}`);
  }
}

