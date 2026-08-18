import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface ManualPaymentRequestedPayload {
  orderId: string;
  customerId: string;
  targetId: string;
  adminId: string;
  paymentDeadline: Date;
  orderNumber: string;
}

export class ManualPaymentRequestedEvent extends DomainEvent<ManualPaymentRequestedPayload> {
  readonly eventName = 'ManualPaymentRequested';

  constructor(
    aggregateId: string,
    payload: ManualPaymentRequestedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('ManualPaymentRequestedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
