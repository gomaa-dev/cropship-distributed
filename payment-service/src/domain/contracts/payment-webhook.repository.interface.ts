export abstract class IPaymentWebhookRepository {
  abstract save(webhook: PaymentWebhookData): Promise<void>;
  abstract findByEventId(eventId: string): Promise<PaymentWebhookData | null>;
  abstract markAsProcessed(eventId: string, errorMessage?: string): Promise<void>;
}

export interface PaymentWebhookData {
  id?: string;
  provider: string;
  eventId: string;
  eventType: string;
  payload: any;
  processed: boolean;
  processedAt?: Date | null;
  errorMessage?: string | null;
  createdAt?: Date;
}

