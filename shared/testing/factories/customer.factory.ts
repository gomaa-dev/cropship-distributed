import { CustomerType } from '@shared/domain/enums';
import { SubscriptionPlanId } from '@shared/domain/value-object/subscription-plan-id.vo';

import { Customer } from '../../../modules/customer/internal/domain/models/customer/customer.aggregate';
import { UserId } from '../../../shared/domain/value-object/user-id.vo';

export const createTestCustomer = (
  overrides: Partial<{
    userId: string;
    type: CustomerType;
    subscription?: {
      planId: number;
      planName: string;
      price: number;
      interval: string;
      trialPeriodDays?: number;
    };
  }> = {},
): Customer => {
  const userId = overrides.userId ? UserId.fromString(overrides.userId) : UserId.create();

  const customer = Customer.create(userId, overrides.type || CustomerType.CONSUMER);

  if (overrides.subscription) {
    customer.activateSubscription({
      planId: SubscriptionPlanId.fromNumber(overrides.subscription.planId),
      planName: overrides.subscription.planName,
      price: overrides.subscription.price,
      interval: overrides.subscription.interval,
      benefits: ['Benefit 1'],
      quotaLimits: { maxOrders: 10 },
      trialPeriodDays: overrides.subscription.trialPeriodDays || null,
    });
  }

  return customer;
};
