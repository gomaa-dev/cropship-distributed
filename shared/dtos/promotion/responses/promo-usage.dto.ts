import { DiscountType } from '@shared/domain/enums';

export interface PromoUsageResponseDto {
  id: string;
  promoCodeId: string;
  orderId: string;
  customerId: string;
  discountType: DiscountType;
  discountValue: string;
  discountApplied: string;
  currency: string;
  orderTotalBefore: string;
  orderTotalAfter: string;
  usedAt: Date;
  ipAddress: string | null;
  userAgent: string | null;
}
