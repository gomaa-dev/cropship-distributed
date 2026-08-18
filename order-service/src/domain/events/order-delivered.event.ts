import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderDeliveredPayload = {
  orderNumber: string;
  userId: string;
};

export class OrderDeliveredEvent extends DomainEvent<OrderDeliveredPayload> {
  readonly eventName = 'OrderDelivered';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderDeliveredEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

