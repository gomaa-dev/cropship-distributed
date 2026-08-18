import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

export interface BillingCycleResult {
  externalId: string; // Stripe subscription ID
  nextBillingDate: Date;
  trialEndDate?: Date;
}

export abstract class IBillingGateway {
  abstract createSubscription(params: {
    customerId: CustomerId;
    planId: SubscriptionPlanId;
    planName: string;
    amount: number;
    interval: string;
    trialPeriodDays: number | null;
  }): Promise<BillingCycleResult>;

  abstract scheduleTrialExpiryNotification(params: {
    customerId: CustomerId;
    planName: string;
    trialEndDate?: Date;
    notifyAt?: Date;
  }): Promise<void>;
}

