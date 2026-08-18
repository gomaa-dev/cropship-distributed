import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PaymentWindowExpiredPayload = {
  orderNumber: string;
  userId: string;
};

export class PaymentWindowExpiredEvent extends DomainEvent<PaymentWindowExpiredPayload> {
  readonly eventName = 'PaymentWindowExpired';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('PaymentWindowExpiredEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

