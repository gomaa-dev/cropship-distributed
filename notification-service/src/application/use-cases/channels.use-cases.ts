import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { INotificationDispatchRepository } from '../../domain/contracts/notification-dispatch.repository.interface';
import { DISPATCH_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class TriggerChannelFallbackUseCase {
  constructor(
    @Inject(DISPATCH_REPO_TOKEN) private readonly repo: INotificationDispatchRepository,
  ) {}

  async execute(dto: { dispatchId: string; failedChannel: string }) {
    const dispatch = await this.repo.findById(dto.dispatchId);
    if (!dispatch) throw new NotFoundException('Dispatch not found');
    
    // Add fallback delivery attempt
    dispatch.addAttempt({
      channel: 'EMAIL', // fallback channel
      status: 'PENDING',
      attemptedAt: new Date(),
      provider: 'FALLBACK_PROVIDER',
    } as any);

    await this.repo.save(dispatch);
    return dispatch;
  }
}

@Injectable()
export class HandleWhatsappWebhookUseCase {
  constructor(
    @Inject(DISPATCH_REPO_TOKEN) private readonly repo: INotificationDispatchRepository,
  ) {}

  async execute(webhookPayload: { messageId?: string; status?: string; dispatchId?: string }) {
    if (webhookPayload.dispatchId) {
      const dispatch = await this.repo.findById(webhookPayload.dispatchId);
      if (dispatch) {
        if (webhookPayload.status === 'DELIVERED' || webhookPayload.status === 'READ') {
          dispatch.complete();
        } else if (webhookPayload.status === 'FAILED') {
          dispatch.fail();
        }
        await this.repo.save(dispatch);
        return { success: true };
      }
    }
    return { success: true, processed: false };
  }
}

