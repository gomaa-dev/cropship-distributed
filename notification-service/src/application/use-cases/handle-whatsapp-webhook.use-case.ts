import { Injectable, Logger } from '@nestjs/common';

import { NotificationChannel } from '@shared/domain/enums';

import { INotificationDispatchRepository } from '../../domain/contracts/notification-dispatch.repository.interface';
import { TriggerChannelFallbackUseCase } from './trigger-channel-fallback.use-case';
import { UpdateDispatchStatusUseCase } from './update-dispatch-status.use-case';

export interface WhatsAppWebhookStatus {
  id: string;
  status: string;
  timestamp: string;
  recipient_id: string;
  errors?: Array<{
    code: number;
    title: string;
    message: string;
    error_data?: any;
  }>;
}

export interface WhatsAppWebhookPayload {
  object: string;
  entry: Array<{
    id: string;
    changes: Array<{
      value: {
        messaging_product: string;
        metadata: {
          display_phone_number: string;
          phone_number_id: string;
        };
        statuses?: WhatsAppWebhookStatus[];
      };
      field: string;
    }>;
  }>;
}

@Injectable()
export class HandleWhatsAppWebhookUseCase {
  private readonly logger = new Logger(HandleWhatsAppWebhookUseCase.name);

  constructor(
    private readonly dispatchRepo: INotificationDispatchRepository,
    private readonly updateDispatchStatusUseCase: UpdateDispatchStatusUseCase,
    private readonly triggerChannelFallbackUseCase: TriggerChannelFallbackUseCase,
  ) {}

  async execute(payload: WhatsAppWebhookPayload): Promise<void> {
    const statuses = payload.entry?.[0]?.changes?.[0]?.value?.statuses;
    if (!statuses || !Array.isArray(statuses)) {
      this.logger.debug('WhatsApp webhook received without statuses. Skipping.');
      return;
    }

    for (const statusUpdate of statuses) {
      const { id: wamid, status, errors } = statusUpdate;
      
      this.logger.log({ status, wamid }, `Processing WhatsApp status update: ${status} for wamid: ${wamid}`);

      const attempt = await this.dispatchRepo.findAttemptByProviderMessageId(wamid);
      if (!attempt) {
        this.logger.warn({ wamid }, `Received WhatsApp status for unknown message ID: ${wamid}`);
        continue;
      }

      try {
        let failed = false;
        switch (status) {
          case 'delivered':
            attempt.markAsDelivered();
            break;
          case 'read':
            attempt.markAsRead();
            break;
          case 'failed':
            const error = errors?.[0];
            attempt.markAsFailed(
              error?.code?.toString() || 'WHATSAPP_ERROR',
              error?.message || 'Unknown WhatsApp error',
            );
            this.logger.error(
              {
                wamid,
                errorCode: error?.code,
                err: error ? new Error(error.message) : new Error('Unknown WhatsApp error'),
              },
              `WhatsApp delivery failed for wamid ${wamid}`,
            );
            failed = true;
            break;
          case 'sent':
            // Meta sends 'sent' status, but we usually mark as sent when the API call succeeds.
            // We can ignore this or ensure it's at least in SENT status.
            if (attempt.status === 'QUEUED') {
                attempt.markAsSent(wamid);
            }
            break;
          default:
            this.logger.debug({ status, wamid }, `Ignored WhatsApp status: ${status} for wamid: ${wamid}`);
            continue;
        }

        await this.dispatchRepo.saveAttemptAndUpdateStatus(attempt);

        if (failed) {
          await this.triggerChannelFallbackUseCase.execute(
            attempt.dispatchId.value,
            NotificationChannel.WHATSAPP,
          );
        }
      } catch (error: any) {
        this.logger.error(
          {
            wamid,
            err: error instanceof Error ? error : new Error(String(error)),
          },
          `Failed to update WhatsApp attempt status for wamid ${wamid}`,
        );
        // We don't throw here to continue processing other statuses in the same webhook
      }
    }
  }
}

