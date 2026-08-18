import { IntervalType } from '@shared/domain/enums';

import { SubscriptionPlan } from '../../domain/aggregates/subscription-plan/subscription-plan.aggregate';

export class SubscriptionDtoMapper {
  // ==================== TO PUBLIC DTO ====================
  static toPublicDto(plan: SubscriptionPlan) {
    const planPublicDto: SubscriptionPlanPublicDto = {
      id: plan.id.toNumber(),
      pricing: {
        amount: Number(plan.pricingAmount), // BigInt to Number for JSON safety
        interval: plan.interval,
      },
      name: plan.name,
      description: plan.description,
      benefits: plan.benefitsList,
      trialDays: plan.trialPeriodDays,
      earlyAccess: plan.hasEarlyAccess,
      isActive: plan.isActive,
    };
    return planPublicDto;
  }
}

export interface SubscriptionPlanPublicDto {
  id: number;
  name: string;
  description: string | null;
  benefits: ReadonlyArray<string>;
  pricing: {
    amount: number;
    interval: IntervalType;
  };
  trialDays: number | null;
  earlyAccess: boolean;
  isActive: boolean;
}
