import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderPaymentLinkExpiredPayload = {
  orderNumber: string;
  userId: string;
  paymentLinkId: string;
};

export class OrderPaymentLinkExpiredEvent extends DomainEvent<OrderPaymentLinkExpiredPayload> {
  readonly eventName = 'OrderPaymentLinkExpired';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderPaymentLinkExpiredEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

