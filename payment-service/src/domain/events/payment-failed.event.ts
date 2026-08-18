import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PaymentFailedPayload = {
  orderId: string;
  customerId: string;
  errorCode: string;
  errorMessage: string | null;
};

export class PaymentFailedEvent extends DomainEvent<PaymentFailedPayload> {
  readonly eventName = 'PaymentFailed';

  public override getRecipientId(): string {
    const recipient = this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('PaymentFailedEvent: recipient user ID is required in actor context');
    }
    return recipient.trim();
  }
}
