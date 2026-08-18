import { DomainEvent } from '@shared/domain/base/domain-event.base';

export interface DriverPaymentWaitInstructionPayload {
  targetId: string;
  orderNumber: string;
  amount?: number;
}

export class DriverPaymentWaitInstructionEvent extends DomainEvent<DriverPaymentWaitInstructionPayload> {
  readonly eventName = 'DriverPaymentWaitInstruction';

  constructor(aggregateId: string, payload: DriverPaymentWaitInstructionPayload, options?: any) {
    super(aggregateId, payload, options);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('DriverPaymentWaitInstructionEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}
