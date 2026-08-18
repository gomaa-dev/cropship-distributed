import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DeliveryPaymentForfeitedPayload = {
  orderNumber: string;
  userId: string;
  forfeitedAmount: number;
};

export class DeliveryPaymentForfeitedEvent extends DomainEvent<DeliveryPaymentForfeitedPayload> {
  readonly eventName = 'DeliveryPaymentForfeited';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('DeliveryPaymentForfeitedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

