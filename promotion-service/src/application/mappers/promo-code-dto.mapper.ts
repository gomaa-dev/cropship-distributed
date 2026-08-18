import { PromoCodeResponseDto } from '../../application/dtos/responses/promo-code.dto';
import { ValidationResultDto } from '../../application/dtos/responses/validation-result.dto';
import { PromoCode } from '../../domain/aggregates/promo-code.aggregate';
import { PromoValidationResult } from '../use-cases/validate-promo-code.usecase';

export class PromoCodeDtoMapper {
  static toResponse(promoCode: PromoCode): PromoCodeResponseDto {
    const props = promoCode.toObject();
    return {
      id: props.id.value,
      campaignId: props.campaignId?.value ?? null,
      code: props.code.value,
      discountType: props.discount.type,
      discountValue: props.discount.value.toString(),
      currency: props.discount.currency,
      maxDiscountAmount: props.discount.maxAmount?.cents.toString() ?? null,
      minOrderValue: props.minOrderValue?.cents.toString() ?? null,
      maxUsesTotal: props.usageLimits.maxTotal,
      maxUsesPerCustomer: props.usageLimits.maxPerCustomer,
      currentUsageCount: props.usageLimits.currentCount,
      validFrom: props.validity.validFrom,
      validUntil: props.validity.validUntil,
      isActive: props.isActive,
      applicableProductIds: props.productRestrictions.applicableProductIds,
      applicableCategoryIds: props.productRestrictions.applicableCategoryIds,
      excludedProductIds: props.productRestrictions.excludedProductIds,
      restrictToCustomerIds: props.customerRestrictions.restrictToCustomerIds,
      restrictToFirstOrder: props.customerRestrictions.restrictToFirstOrder,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static toResponseMany(promoCodes: PromoCode[]): PromoCodeResponseDto[] {
    return promoCodes.map((pc) => this.toResponse(pc));
  }

  static toValidationResponse(result: PromoValidationResult): ValidationResultDto {
    return {
      isValid: result.isValid,
      reason: result.reason,
      discountAmount: result.discountApplied?.toString() ?? '0',
      currency: result.currency ?? 'EGP',
      orderTotalAfter: result.orderTotalAfter?.toString(),
      promoCodeId: result.promoCodeId,
    };
  }
}

