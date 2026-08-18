import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import {
  SubscriptionPlan,
  SubscriptionPlanProps,
} from '../../../domain/aggregates/subscription-plan/subscription-plan.aggregate';
import {
  SubscriptionPlanPersistenceMapper,
  SubscriptionPlanPersistenceProps,
} from './subscription-plan-persistence.mapper';

@Injectable()
export class SubscriptionPlanPersistenceStrategy extends BasePersistenceStrategy<
  SubscriptionPlan,
  SubscriptionPlanProps,
  SubscriptionPlanPersistenceProps,
  Prisma.SubscriptionPlanEntityCreateInput,
  Prisma.SubscriptionPlanEntityUpdateInput
> {
  toPrismaCreate(domain: SubscriptionPlan): Prisma.SubscriptionPlanEntityCreateInput {
    const props = SubscriptionPlanPersistenceMapper.toPersistence(domain);
    return {
      name: props.name,
      description: props.description,
      benefits: PrismaUtil.jsonField(props.benefits),
      quotaLimits: PrismaUtil.jsonField(props.quotaLimits),
      earlyAccessFlag: props.earlyAccessFlag,
      tierPricing: props.tierPricing,
      interval: props.interval,
      trialPeriodDays: props.trialPeriodDays,
      isActive: props.isActive,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }

  toPrismaUpdateWithDiff(
    domain: SubscriptionPlan,
    original: SubscriptionPlanPersistenceProps,
  ): Prisma.SubscriptionPlanEntityUpdateInput {
    const current = SubscriptionPlanPersistenceMapper.toPersistence(domain);

    const diff = this.computeDiff(original, current, {
      immutableFields: ['id', 'createdAt', 'version'],
    });

    return diff as Prisma.SubscriptionPlanEntityUpdateInput;
  }
}


