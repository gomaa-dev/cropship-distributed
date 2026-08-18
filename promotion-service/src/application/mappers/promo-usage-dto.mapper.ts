import { PromoUsageResponseDto } from '../../application/dtos/responses/promo-usage.dto';
import { PromoUsage } from '../../domain/aggregates/promo-usage.entity';

export class PromoUsageDtoMapper {
  static toResponse(usage: PromoUsage): PromoUsageResponseDto {
    const props = usage.toObject();
    return {
      id: props.id.value,
      promoCodeId: props.promoCodeId.value,
      orderId: props.orderId,
      customerId: props.customerId,
      discountType: props.discountType,
      discountValue: props.discountValue.toString(),
      discountApplied: props.discountApplied.cents.toString(),
      currency: props.discountApplied.currency,
      orderTotalBefore: props.orderTotalBefore.cents.toString(),
      orderTotalAfter: props.orderTotalAfter.cents.toString(),
      usedAt: props.usedAt,
      ipAddress: props.ipAddress,
      userAgent: props.userAgent,
    };
  }

  static toResponseMany(usages: PromoUsage[]): PromoUsageResponseDto[] {
    return usages.map((u) => this.toResponse(u));
  }
}

