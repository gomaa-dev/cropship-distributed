import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type RefundInitiatedPayload = {
  refundId: string;
  refundRequestId: string | null;
  customerId: string;
  amount: number;
  currency: string;
  reason: string | null;
};

export class RefundInitiatedEvent extends DomainEvent<RefundInitiatedPayload> {
  readonly eventName = 'RefundInitiated';

  public override getRecipientId(): string {
    const recipient = this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('RefundInitiatedEvent: recipient user ID is required in actor context');
    }
    return recipient.trim();
  }
}
