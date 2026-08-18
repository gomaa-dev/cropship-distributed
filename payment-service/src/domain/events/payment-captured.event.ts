import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PaymentCapturedPayload = {
  orderId: string;
  customerId: string;
  capturedAmount: number;
};

export class PaymentCapturedEvent extends DomainEvent<PaymentCapturedPayload> {
  readonly eventName = 'PaymentCaptured';

  public override getRecipientId(): string {
    const recipient = this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('PaymentCapturedEvent: recipient user ID is required in actor context');
    }
    return recipient.trim();
  }
}
