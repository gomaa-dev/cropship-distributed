import { Prisma } from '@prisma/client';
import { ActiveSubscriptionEntitySchema } from 'generated/zod';
import { Money } from '@shared/domain/value-object/money.vo';
import { SubscriptionPlanId } from '@supplier/domain/value-objects/subscription-plan-id.vo';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import { ActiveSubscription } from '../../../domain/aggregates/customer/entities/active-subscription.entity';

export class ActiveSubscriptionPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   * Rehydrates the ActiveSubscription entity from database raw data.
   */
  static toDomain(raw: unknown): ActiveSubscription {
    // 1. Validate with Zod to protect the Domain from bad DB data
    const validated = ActiveSubscriptionEntitySchema.parse(raw);

    return ActiveSubscription.rehydrate({
      id: validated.id,
      planId: SubscriptionPlanId.fromNumber(validated.planId),
      planName: validated.planName,
      // Mapping primitive bigint/number to Money Value Object
      lockedInPrice: Money.fromCents(validated.lockedInPrice),
      interval: validated.interval,
      // Domain uses a Set for efficient benefit checking, DB uses an Array
      benefits: Object.freeze((validated.benefits as string[]) || []),
      quotaLimits: validated.quotaLimits as Record<string, any>,
      status: validated.status as any,
      trialEnd: validated.trialEnd,
      currentPeriodStart: validated.currentPeriodStart,
      currentPeriodEnd: validated.currentPeriodEnd,
      canceledAt: validated.canceledAt,
      subscribedAt: validated.subscribedAt,
      createdAt: validated.createdAt,
      customerId: validated.customerId,
      trialPeriodDays: validated.trialPeriodDays || 0,
      billingCycleReference: validated.billingCycleReference || '',
      cancelReason: validated.cancelReason || '',
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   * Uses clean toObject() pattern.
   */
  static toPersistence(
    sub: ActiveSubscription,
  ): Prisma.ActiveSubscriptionEntityCreateWithoutCustomerInput {
    return {
      id: sub.id,
      // Convert VOs back to primitives for Prisma
      planId: sub.planId.toNumber(),
      planName: sub.planName,
      lockedInPrice: sub.lockedInPrice.cents,
      interval: sub.interval,
      // Convert Set back to Array for JSON storage
      benefits: PrismaUtil.jsonArray([...sub.benefits]),
      quotaLimits: PrismaUtil.jsonField(sub.quotaLimits),
      status: sub.status,
      trialEnd: sub.trialEnd,
      currentPeriodStart: sub.currentPeriodStart,
      currentPeriodEnd: sub.currentPeriodEnd,
      canceledAt: sub.canceledAt,
      subscribedAt: sub.subscribedAt,
      createdAt: sub.createdAt,
      trialPeriodDays: sub.trialPeriodDays,
      billingCycleReference: sub.billingCycleReference,
      cancelReason: sub.cancelReason,
    };
  }
}


