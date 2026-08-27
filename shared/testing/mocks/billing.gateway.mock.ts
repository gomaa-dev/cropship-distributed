import { IBillingGateway, BillingCycleResult } from '@modules/customer/internal/application/interfaces/billing.gateway.interface';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { SubscriptionPlanId } from '@shared/domain/value-object/subscription-plan-id.vo';

export class MockBillingGateway implements IBillingGateway {
  public scheduledNotifications: any[] = [];
  public createdSubscriptions: any[] = [];

  async createSubscription(params: {
    customerId: CustomerId;
    planId: SubscriptionPlanId;
    planName: string;
    amount: number;
    interval: string;
    trialPeriodDays: number | null;
  }): Promise<BillingCycleResult> {
    this.createdSubscriptions.push(params);
    const nextBillingDate = new Date();
    nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);

    return {
      externalId: `sub_${Math.random().toString(36).substring(7)}`,
      nextBillingDate,
      trialEndDate: params.trialPeriodDays
        ? new Date(Date.now() + params.trialPeriodDays * 24 * 60 * 60 * 1000)
        : undefined,
    };
  }

  async scheduleTrialExpiryNotification(params: {
    customerId: CustomerId;
    planName: string;
    trialEndDate?: Date;
    notifyAt?: Date;
  }): Promise<void> {
    this.scheduledNotifications.push(params);
  }

  clear(): void {
    this.createdSubscriptions = [];
    this.scheduledNotifications = [];
  }
}
