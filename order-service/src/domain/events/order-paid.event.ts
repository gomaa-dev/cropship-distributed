import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderPaidPayload = {
  orderNumber: string;
  userId: string;
  amount: number;
  paymentMethod: string;
};

export class OrderPaidEvent extends DomainEvent<OrderPaidPayload> {
  readonly eventName = 'OrderPaid';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderPaidEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

