import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SubscriptionPastDuePayload = {
  billingReference: string;
  planName: string;
  currentPeriodEnd: Date;
  amount: string;
};

export class SubscriptionPastDueEvent extends DomainEvent<SubscriptionPastDuePayload> {
  readonly eventName = 'SubscriptionPastDue';
}

