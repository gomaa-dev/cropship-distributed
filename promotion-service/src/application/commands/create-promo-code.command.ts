import { DiscountType } from '@shared/domain/enums';

export interface CreatePromoCodeCommand {
  campaignId?: string;
  code: string;
  discountType: DiscountType;
  discountValue: bigint;
  currency?: string;
  maxDiscountAmount?: bigint;
  minOrderValue?: bigint;
  maxUsesTotal?: number;
  maxUsesPerCustomer?: number;
  validFrom: Date;
  validUntil: Date;
  applicableProductIds?: string[];
  applicableCategoryIds?: string[];
  excludedProductIds?: string[];
  restrictToCustomerIds?: string[];
  restrictToFirstOrder?: boolean;
  createdBy: string;
}
