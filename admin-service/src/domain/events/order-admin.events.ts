import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderConfirmedByAdminPayload = {
  confirmedBy: string;
};

export class OrderConfirmedByAdminEvent extends DomainEvent<OrderConfirmedByAdminPayload> {
  readonly eventName = 'OrderConfirmedByAdmin';
}

export type OrderCancelledByAdminPayload = {
  cancelledBy: string;
  reason: string;
};

export class OrderCancelledByAdminEvent extends DomainEvent<OrderCancelledByAdminPayload> {
  readonly eventName = 'OrderCancelledByAdmin';
}

