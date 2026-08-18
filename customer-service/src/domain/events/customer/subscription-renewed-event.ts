import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SubscriptionRenewedPayload = {
  planId: string;
  newEnd: Date;
};

export class SubscriptionRenewedEvent extends DomainEvent<SubscriptionRenewedPayload> {
  readonly eventName = 'SubscriptionRenewed';
}

