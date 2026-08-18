import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface ManualPaymentRejectedPayload {
  orderId: string;
  customerId: string;
  targetId: string;
  adminId: string;
  reason: string;
}

export class ManualPaymentRejectedEvent extends DomainEvent<ManualPaymentRejectedPayload> {
  readonly eventName = 'ManualPaymentRejected';

  constructor(
    aggregateId: string,
    payload: ManualPaymentRejectedPayload,
    metadata?: { userId?: string },
  ) {
    super(aggregateId, payload, metadata);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('ManualPaymentRejectedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
