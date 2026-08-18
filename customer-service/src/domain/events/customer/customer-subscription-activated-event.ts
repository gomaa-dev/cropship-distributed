import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CustomerSubscriptionActivatedPayload = {
  planId: string;
  planName: string;
  price: number;
  interval: string;
  quotaLimits: any;
  hasTrial: boolean;
  trialPeriodDays: number | null;
  currentPeriodEnd: Date;
};

export class CustomerSubscriptionActivatedEvent extends DomainEvent<CustomerSubscriptionActivatedPayload> {
  readonly eventName = 'CustomerSubscriptionActivated';
}

