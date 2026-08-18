import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { PromoCode, PromoCodeProps } from '../../../domain/aggregates';
import { PromoCodePersistenceMapper, PromoCodePersistenceProps } from '../mappers/promo-code-persistence.mapper';

@Injectable()
export class PromoCodePersistenceStrategy extends BasePersistenceStrategy<
  PromoCode,
  PromoCodeProps,
  PromoCodePersistenceProps,
  Prisma.PromoCodeEntityCreateInput,
  Prisma.PromoCodeEntityUpdateInput
> {
  toPrismaCreate(promoCode: PromoCode): Prisma.PromoCodeEntityCreateInput {
    const props = PromoCodePersistenceMapper.toPersistence(promoCode);

    return {
      id: props.id,
      code: props.code,
      discountType: props.discountType,
      discountValue: props.discountValue,
      currency: props.currency,
      maxDiscountAmount: props.maxDiscountAmount,
      minOrderValue: props.minOrderValue,
      maxUsesTotal: props.maxUsesTotal,
      maxUsesPerCustomer: props.maxUsesPerCustomer,
      currentUsageCount: props.currentUsageCount,
      validFrom: props.validFrom,
      validUntil: props.validUntil,
      isActive: props.isActive,
      applicableProductIds: props.applicableProductIds,
      applicableCategoryIds: props.applicableCategoryIds,
      excludedProductIds: props.excludedProductIds,
      restrictToCustomerIds: props.restrictToCustomerIds,
      restrictToFirstOrder: props.restrictToFirstOrder,
      createdBy: props.createdBy,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1,
      campaign: props.campaignId ? { connect: { id: props.campaignId } } : undefined,
    };
  }

  toPrismaUpdateWithDiff(
    promoCode: PromoCode,
    original: PromoCodePersistenceProps,
  ): Prisma.PromoCodeEntityUpdateInput {
    const current = PromoCodePersistenceMapper.toPersistence(promoCode);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'code', 'createdAt', 'createdBy', 'version'],
      includeVersion: true,
    }) as Prisma.PromoCodeEntityUpdateInput;
  }
}

