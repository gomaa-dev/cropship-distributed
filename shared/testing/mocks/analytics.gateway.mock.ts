import { IAnalyticsGateway } from '../../../modules/customer/internal/application/interfaces/analytics.gateway.interface';
import { CustomerId } from '../../../shared/domain/value-object/customer-id.vo';
import { SubscriptionPlanId } from '../../../shared/domain/value-object/subscription-plan-id.vo';

export class MockAnalyticsGateway implements IAnalyticsGateway {
  public trackedSubscriptions: any[] = [];

  async trackSubscription(params: {
    customerId: CustomerId;
    planId: SubscriptionPlanId;
    planName: string;
    price: number;
    interval: string;
    hasTrialPeriod: boolean;
    timestamp: Date;
  }): Promise<void> {
    this.trackedSubscriptions.push(params);
  }

  clear(): void {
    this.trackedSubscriptions = [];
  }
}
