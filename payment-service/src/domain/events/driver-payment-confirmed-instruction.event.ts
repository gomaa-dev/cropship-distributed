import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface DriverPaymentConfirmedInstructionPayload {
  targetId: string;
  orderNumber: string;
}

export class DriverPaymentConfirmedInstructionEvent extends DomainEvent<DriverPaymentConfirmedInstructionPayload> {
  readonly eventName = 'DriverPaymentConfirmedInstruction';

  constructor(aggregateId: string, payload: DriverPaymentConfirmedInstructionPayload, options?: any) {
    super(aggregateId, payload, options);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('DriverPaymentConfirmedInstructionEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
