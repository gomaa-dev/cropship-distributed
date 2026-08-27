import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IPaymentWebhookRepository, PaymentWebhookData } from '../../../domain/contracts/payment-webhook.repository.interface';

@Injectable()
export class PaymentWebhookRepository implements IPaymentWebhookRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(webhook: PaymentWebhookData): Promise<void> {
    try {
      await this.prisma.paymentWebhookEvent.create({
        data: {
          provider: webhook.provider,
          eventId: webhook.eventId,
          eventType: webhook.eventType,
          payload: webhook.payload,
          processed: webhook.processed,
          processedAt: webhook.processedAt,
          errorMessage: webhook.errorMessage,
        },
      });
    } catch (error: any) {
      // Re-throw to be handled by use case (e.g., P2002 detection)
      throw error;
    }
  }

  async findByEventId(eventId: string): Promise<PaymentWebhookData | null> {
    const raw = await this.prisma.paymentWebhookEvent.findUnique({
      where: { eventId },
    });

    if (!raw) return null;

    return {
      id: raw.id,
      provider: raw.provider,
      eventId: raw.eventId,
      eventType: raw.eventType,
      payload: raw.payload,
      processed: raw.processed,
      processedAt: raw.processedAt,
      errorMessage: raw.errorMessage,
      createdAt: raw.createdAt,
    };
  }

  async markAsProcessed(eventId: string, errorMessage?: string): Promise<void> {
    await this.prisma.paymentWebhookEvent.update({
      where: { eventId },
      data: {
        processed: true,
        processedAt: new Date(),
        errorMessage: errorMessage ?? null,
      },
    });
  }
}

