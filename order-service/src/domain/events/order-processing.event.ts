import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderProcessingPayload = {
  orderNumber: string;
  userId: string;
};

export class OrderProcessingEvent extends DomainEvent<OrderProcessingPayload> {
  readonly eventName = 'OrderProcessing';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderProcessingEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

