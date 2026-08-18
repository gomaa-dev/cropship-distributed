import { SubscriptionPlanEntitySchema } from 'generated/zod';
import { Money } from '@shared/domain/value-object/money.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { IntervalType } from '@shared/domain/enums';

import { PlanBenefits } from '../../../../domain/aggregates/subscription-plan/value-objects/plan-benefits.vo';

import {
  SubscriptionPlan,
  SubscriptionPlanPersistenceProps,
} from '../../../domain/aggregates/subscription-plan/subscription-plan.aggregate';
import { QuotaLimits } from '../../../../domain/aggregates/subscription-plan/value-objects/quota-limits.vo';

export type { SubscriptionPlanPersistenceProps };

export class SubscriptionPlanPersistenceMapper {
  static toDomainMany(raw: unknown[]): SubscriptionPlan[] {
    return raw.map((i) => this.toDomain(i)).filter((i): i is SubscriptionPlan => i !== null);
  }
  static toDomain(raw: unknown): SubscriptionPlan {
    // 1. Validate structure against your actual Prisma Schema
    const validated = SubscriptionPlanEntitySchema.parse(raw);

    return SubscriptionPlan.rehydrate({
      id: SubscriptionPlanId.fromNumber(validated.id),
      name: validated.name,
      description: validated.description,
      benefits: PlanBenefits.fromArray(validated.benefits as string[]),
      quotaLimits: validated.quotaLimits
        ? QuotaLimits.fromObject(validated.quotaLimits as Record<string, any>)
        : null,
      earlyAccessFlag: validated.earlyAccessFlag,
      tierPricing: Money.fromCents(validated.tierPricing),
      interval: validated.interval as IntervalType,
      trialPeriodDays: validated.trialPeriodDays,
      isActive: validated.isActive,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: (validated as any).version ?? 1,
    });
  }

  // ==================== TO PERSISTENCE ====================
  // Preparing an aggregate to be saved by Prisma
  static toPersistence(plan: SubscriptionPlan): SubscriptionPlanPersistenceProps {
    const id = plan.id;

    return {
      ...(id && !id.isUnassigned() && { id: id.toNumber() }),

      name: plan.name,
      description: plan.description,
      benefits: PrismaUtil.jsonArray([...plan.benefitsList]),
      quotaLimits: plan.quotaLimitsObject ? PrismaUtil.jsonObject(plan.quotaLimitsObject) : null,
      earlyAccessFlag: plan.hasEarlyAccess,
      tierPricing: plan.pricingAmount,
      interval: plan.interval,
      trialPeriodDays: plan.trialPeriodDays,
      isActive: plan.isActive,
      createdAt: plan.createdAt,
      updatedAt: plan.updatedAt,
      version: plan.version,
    };
  }
}



