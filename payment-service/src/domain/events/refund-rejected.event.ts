import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type RefundRejectedPayload = {
  refundId: string;
  refundRequestId: string | null;
  customerId: string;
  reason: string;
};

export class RefundRejectedEvent extends DomainEvent<RefundRejectedPayload> {
  readonly eventName = 'RefundRejected';

  public override getRecipientId(): string {
    const recipient = this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('RefundRejectedEvent: recipient user ID is required in actor context');
    }
    return recipient.trim();
  }
}
