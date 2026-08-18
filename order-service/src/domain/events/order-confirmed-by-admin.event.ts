import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderConfirmedByAdminPayload = {
  orderNumber: string;
  userId: string;
  adminId: string;
  paymentDeadline: Date;
  paymentUrl: string;
};

export class OrderConfirmedByAdminEvent extends DomainEvent<OrderConfirmedByAdminPayload> {
  readonly eventName = 'OrderConfirmedByAdmin';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('OrderConfirmedByAdminEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

