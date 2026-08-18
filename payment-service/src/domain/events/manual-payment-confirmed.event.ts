import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface ManualPaymentConfirmedPayload {
  orderId: string;
  customerId: string;
  targetId: string;
  adminId: string;
  amount: number;
}

export class ManualPaymentConfirmedEvent extends DomainEvent<ManualPaymentConfirmedPayload> {
  readonly eventName = 'ManualPaymentConfirmed';

  constructor(
    aggregateId: string,
    payload: ManualPaymentConfirmedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('ManualPaymentConfirmedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
