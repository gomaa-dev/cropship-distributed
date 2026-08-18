import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderCancelledPayload = {
  orderNumber: string;
  userId: string;
  reason: string;
  promoCodeId: string | null;
};

export class OrderCancelledEvent extends DomainEvent<OrderCancelledPayload> {
  readonly eventName = 'OrderCancelled';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderCancelledEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

