import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DepositPaidPayload = {
  orderNumber: string;
  userId: string;
  amount: number;
};

export class DepositPaidEvent extends DomainEvent<DepositPaidPayload> {
  readonly eventName = 'DepositPaid';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('DepositPaidEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

