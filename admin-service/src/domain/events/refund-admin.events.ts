import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type RefundApprovedByAdminPayload = {
  orderId: string;
  approvedBy: string;
  amount: number;
};

export class RefundApprovedByAdminEvent extends DomainEvent<RefundApprovedByAdminPayload> {
  readonly eventName = 'RefundApprovedByAdmin';
}

export type RefundRejectedByAdminPayload = {
  orderId: string;
  rejectedBy: string;
  reason: string;
};

export class RefundRejectedByAdminEvent extends DomainEvent<RefundRejectedByAdminPayload> {
  readonly eventName = 'RefundRejectedByAdmin';
}

