import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderCreatedPayload = {
  orderNumber: string;
  customerId: string;
  userId: string;
  totalAmount: number;
  finalAmount: number;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
};

export class OrderCreatedEvent extends DomainEvent<OrderCreatedPayload> {
  readonly eventName = 'OrderCreated';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderCreatedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

