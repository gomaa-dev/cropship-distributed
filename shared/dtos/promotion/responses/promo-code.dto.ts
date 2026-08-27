import { DiscountType } from '@shared/domain/enums';

export interface PromoCodeResponseDto {
  id: string;
  campaignId: string | null;
  code: string;
  discountType: DiscountType;
  discountValue: string;
  currency: string;
  maxDiscountAmount: string | null;
  minOrderValue: string | null;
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
  createdAt: Date;
  updatedAt: Date;
}
