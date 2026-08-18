import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type RefundCompletedPayload = {
  refundId: string;
  refundRequestId: string | null;
  customerId: string;
  adminNote: string;
  amount: number;
  currency: string;
};

export class RefundCompletedEvent extends DomainEvent<RefundCompletedPayload> {
  readonly eventName = 'RefundCompleted';

  public override getRecipientId(): string {
    const recipient = this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('RefundCompletedEvent: recipient user ID is required in actor context');
    }
    return recipient.trim();
  }
}
