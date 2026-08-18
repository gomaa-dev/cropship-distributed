import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface RemainingPaymentRequestedPayload {
  orderId: string;
  customerId: string;
  targetId: string;
  amount: number;
  currency: string;
}

export class RemainingPaymentRequestedEvent extends DomainEvent<RemainingPaymentRequestedPayload> {
  readonly eventName = 'RemainingPaymentRequested';

  constructor(
    aggregateId: string,
    payload: RemainingPaymentRequestedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('RemainingPaymentRequestedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
