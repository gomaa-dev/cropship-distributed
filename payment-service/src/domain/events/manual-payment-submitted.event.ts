import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface ManualPaymentSubmittedPayload {
  orderId: string;
  customerId: string;
  userId?: string;
}

export class ManualPaymentSubmittedEvent extends DomainEvent<ManualPaymentSubmittedPayload> {
  readonly eventName = 'ManualPaymentSubmitted';

  constructor(
    aggregateId: string,
    payload: ManualPaymentSubmittedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
  }

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('ManualPaymentSubmittedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}
