import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface RemainingPaymentRejectedPayload {
  orderId: string;
  customerId: string;
  targetId: string;
  adminId: string;
  reason: string;
}

export class RemainingPaymentRejectedEvent extends DomainEvent<RemainingPaymentRejectedPayload> {
  readonly eventName = 'RemainingPaymentRejected';

  constructor(
    aggregateId: string,
    payload: RemainingPaymentRejectedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('RemainingPaymentRejectedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
