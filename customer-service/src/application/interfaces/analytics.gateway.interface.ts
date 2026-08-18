import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

export abstract class IAnalyticsGateway {
  abstract trackSubscription(params: {
    customerId: CustomerId;
    planId: SubscriptionPlanId;
    planName: string;
    price: number;
    interval: string;
    hasTrialPeriod: boolean;
    timestamp: Date;
  }): Promise<void>;
}

