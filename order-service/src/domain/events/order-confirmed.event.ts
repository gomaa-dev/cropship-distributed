import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderConfirmedPayload = {
  orderNumber: string;
  userId: string;
  deliveryAddressSnapshot: any;
};

export class OrderConfirmedEvent extends DomainEvent<OrderConfirmedPayload> {
  readonly eventName = 'OrderConfirmed';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderConfirmedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

