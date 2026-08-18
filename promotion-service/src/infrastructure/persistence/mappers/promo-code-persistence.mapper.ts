import { Prisma } from '@prisma/client';
import { PromoCodeEntitySchema } from 'generated/zod';

import { DiscountType } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';
import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import { PromoCode, PromoCodeProps } from '../../../domain/aggregates/promo-code.aggregate';
import {
  CampaignId,
  CustomerRestrictions,
  Discount,
  ProductRestrictions,
  PromoCodeValue,
  UsageLimits,
  ValidityWindow,
} from '../../../domain/value-objects';

interface AdminIdentity {
  [key: string]: string | undefined;
  adminId?: string;
  email?: string;
}

export interface PromoCodePersistenceProps {
  id: string;
  campaignId: string | null;
  code: string;
  discountType: DiscountType;
  discountValue: bigint;
  currency: string;
  maxDiscountAmount: bigint | null;
  minOrderValue: bigint | null;
  maxUsesTotal: number | null;
  maxUsesPerCustomer: number;
  currentUsageCount: number;
  validFrom: Date;
  validUntil: Date;
  isActive: boolean;
  applicableProductIds: string[];
  applicableCategoryIds: string[];
  excludedProductIds: string[];
  restrictToCustomerIds: string[];
  restrictToFirstOrder: boolean;
  createdBy: Prisma.InputJsonValue;
  updatedBy: Prisma.InputJsonValue | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
  usages?: Prisma.PromoUsageEntityCreateWithoutPromoCodeInput[];
}

export class PromoCodePersistenceMapper {
  static toDomain(raw: unknown): PromoCode {
    const validated = PromoCodeEntitySchema.parse(raw);
    const createdBy = validated.createdBy as AdminIdentity;
    const updatedBy = validated.updatedBy as AdminIdentity | null;

    const props: PromoCodeProps = {
      id: PromoCodeId.fromString(validated.id),
      campaignId: validated.campaignId ? CampaignId.fromString(validated.campaignId) : null,
      code: PromoCodeValue.fromString(validated.code),
      discount: Discount.fromRaw(
        validated.discountType as DiscountType,
        Number(validated.discountValue),
        validated.currency,
        validated.maxDiscountAmount,
      ),
      usageLimits: UsageLimits.rehydrate(
        validated.maxUsesTotal,
        validated.maxUsesPerCustomer,
        validated.currentUsageCount,
      ),
      validity: ValidityWindow.create(validated.validFrom, validated.validUntil),
      productRestrictions: ProductRestrictions.create({
        applicableProductIds: validated.applicableProductIds,
        applicableCategoryIds: validated.applicableCategoryIds,
        excludedProductIds: validated.excludedProductIds,
      }),
      customerRestrictions: CustomerRestrictions.create({
        restrictToCustomerIds: validated.restrictToCustomerIds,
        restrictToFirstOrder: validated.restrictToFirstOrder,
      }),
      isActive: validated.isActive,
      minOrderValue:
        validated.minOrderValue !== null
          ? Money.fromCents(validated.minOrderValue, validated.currency)
          : null,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      createdBy: createdBy.adminId || createdBy.email || 'unknown',
      updatedBy: updatedBy ? updatedBy.adminId || updatedBy.email || null : null,
      version: validated.version,
    };

    return PromoCode.rehydrate(props);
  }

  static toDomainMany(raw: unknown[]): PromoCode[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(promoCode: PromoCode): PromoCodePersistenceProps {
    return {
      id: promoCode.id.value,
      campaignId: promoCode.campaignId?.value ?? null,
      code: promoCode.code.value,
      discountType: promoCode.discount.type,
      discountValue: BigInt(promoCode.discount.value),
      currency: promoCode.discount.currency,
      maxDiscountAmount: promoCode.discount.maxAmount?.cents ?? null,
      minOrderValue: promoCode.minOrderValue?.cents ?? null,
      maxUsesTotal: promoCode.usageLimits.maxTotal,
      maxUsesPerCustomer: promoCode.usageLimits.maxPerCustomer,
      currentUsageCount: promoCode.usageLimits.currentCount,
      validFrom: promoCode.validity.validFrom,
      validUntil: promoCode.validity.validUntil,
      isActive: promoCode.isActive,
      applicableProductIds: promoCode.productRestrictions.applicableProductIds,
      applicableCategoryIds: promoCode.productRestrictions.applicableCategoryIds,
      excludedProductIds: promoCode.productRestrictions.excludedProductIds,
      restrictToCustomerIds: promoCode.customerRestrictions.restrictToCustomerIds,
      restrictToFirstOrder: promoCode.customerRestrictions.restrictToFirstOrder,
      createdBy: { adminId: promoCode.createdBy },
      updatedBy: promoCode.updatedBy ? { adminId: promoCode.updatedBy } : null,
      createdAt: promoCode.createdAt,
      updatedAt: promoCode.updatedAt,
      version: promoCode.version,
    };
  }
}

