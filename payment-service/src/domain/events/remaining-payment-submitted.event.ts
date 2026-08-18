import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface RemainingPaymentSubmittedPayload {
  orderId: string;
  customerId: string;
  userId?: string;
}

export class RemainingPaymentSubmittedEvent extends DomainEvent<RemainingPaymentSubmittedPayload> {
  readonly eventName = 'RemainingPaymentSubmitted';

  constructor(
    aggregateId: string,
    payload: RemainingPaymentSubmittedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
  }

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('RemainingPaymentSubmittedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}
