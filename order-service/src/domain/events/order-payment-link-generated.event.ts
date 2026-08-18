import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderPaymentLinkGeneratedPayload = {
  orderNumber: string;
  userId: string;
  paymentLink: string;
  expiresAt: Date;
  attemptsUsed: number;
};

export class OrderPaymentLinkGeneratedEvent extends DomainEvent<OrderPaymentLinkGeneratedPayload> {
  readonly eventName = 'OrderPaymentLinkGenerated';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderPaymentLinkGeneratedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

