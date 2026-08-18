import { ActiveSubscription } from '../../domain/aggregates/customer/entities/active-subscription.entity';

export interface ActiveSubscriptionPublicDto {
  id: string;
  planId: string;
  planName: string;
  price: number;
  priceFormatted: string;
  interval: string;
  benefits: string[];
  hasQuotaLimits: boolean;
  status: string;
  isTrialing: boolean;
  currentPeriodEnd: Date;
  trialEnd: Date | null;
  daysUntilRenewal: number | null;
  subscribedAt: Date;
}

export class ActiveSubscriptionDtoMapper {
  /**
   * Maps the ActiveSubscription entity to a public DTO.
   * Uses property getters for state and methods for time-based calculations.
   */
  static toPublic(sub: ActiveSubscription): ActiveSubscriptionPublicDto {
    const price = sub.lockedInPrice;

    return {
      id: sub.id,
      planId: sub.planId.toString(),
      planName: sub.planName,

      // Formatting Money VO for the UI
      price: price.decimal, // Assuming toDecimal() returns 19.99
      priceFormatted: price.toString(), // Assuming toString() returns "$19.99"

      interval: sub.interval,
      status: sub.status,

      // Calculations (Methods)
      isTrialing: sub.isTrialing,
      daysUntilRenewal: sub.daysUntilRenewal,

      // State properties (Getters)
      currentPeriodEnd: sub.currentPeriodEnd,
      trialEnd: sub.trialEnd,
      subscribedAt: sub.subscribedAt,

      // Benefits & Quotas
      benefits: Array.from(sub.benefits), // Convert ReadonlyArray or Set to standard Array
      hasQuotaLimits: sub.quotaLimits !== null && Object.keys(sub.quotaLimits).length > 0,
    };
  }
}
