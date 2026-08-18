import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SubscriptionReactivatedPayload = {
  planName: string;
  planId: string;
  currentPeriodEnd: Date;
  amount: string;
  reason: string;
};

export class SubscriptionReactivatedEvent extends DomainEvent<SubscriptionReactivatedPayload> {
  readonly eventName = 'SubscriptionReactivated';
}

