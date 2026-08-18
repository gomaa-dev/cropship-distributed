import { DomainEvent } from '@shared/domain/base/domain-event.base';

import { QuotaConfig } from '../../aggregates/subscription-plan/value-objects/quota-limits.vo';

export type SubscriptionPlanChangedPayload = {
  billingReference: string;
  oldPlanId: string;
  newPlanId: string;
  newPlanName: string;
  newPrice: string;
  newInterval: string;
  newQuotaLimits: QuotaConfig | null;
  currentPeriodEnd: Date;
};

/**
 * SubscriptionPlanChanged Domain Event
 * Represents subscriptionPlanChanged occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class SubscriptionPlanChangedEvent extends DomainEvent<SubscriptionPlanChangedPayload> {
  readonly eventName = 'SubscriptionPlanChanged';
}

