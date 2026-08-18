import { DomainEvent } from '@shared/domain/base/domain-event.base';

import { RefundReasonCategory } from '../enums/prisma-enums';

export type RefundRequestedPayload = {
  orderNumber: string;
  userId: string;
  amount: number;
  reason: string;
  reasonCategory: RefundReasonCategory;
  requestedBy: string;
};

export class RefundRequestedEvent extends DomainEvent<RefundRequestedPayload> {
  readonly eventName = 'RefundRequested';

  public override getRecipientId(): string {
    const recipient = this.payload?.userId || this.userId;
    if (!recipient || recipient.trim() === '') {
      throw new Error('RefundRequestedEvent: recipient user ID is required in payload or actor context');
    }
    return recipient.trim();
  }
}

export type RefundApprovedPayload = {
  orderId: string;
  paymentId: string;
  amount: number;
  currency: string;
  approvedBy: string;
};

export class RefundApprovedEvent extends DomainEvent<RefundApprovedPayload> {
  readonly eventName = 'RefundApproved';
}

export type RefundRejectedPayload = {
  orderId: string;
  reason: string;
  rejectedBy: string;
};

export class RefundRejectedEvent extends DomainEvent<RefundRejectedPayload> {
  readonly eventName = 'RefundRejected';
}

