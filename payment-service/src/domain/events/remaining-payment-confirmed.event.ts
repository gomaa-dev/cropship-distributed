import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface RemainingPaymentConfirmedPayload {
  orderId: string;
  customerId: string;
  targetId: string;
  adminId: string;
  amount: number;
}

export class RemainingPaymentConfirmedEvent extends DomainEvent<RemainingPaymentConfirmedPayload> {
  readonly eventName = 'RemainingPaymentConfirmed';

  constructor(
    aggregateId: string,
    payload: RemainingPaymentConfirmedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('RemainingPaymentConfirmedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
