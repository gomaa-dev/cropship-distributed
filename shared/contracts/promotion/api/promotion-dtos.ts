export interface CreateCampaignRequestDto {
  name: string;
  description?: string;
  targetSegment: string[];
  targetCountries: string[];
  targetCustomerTypes: string[];
  totalBudget?: number;
  maxRedemptions?: number;
  startsAt: Date;
  endsAt: Date;
  createdBy: string;
}

export interface CreatePromoCodeRequestDto {
  campaignId?: string;
  code: string;
  discountType: string;
  discountValue: number;
  currency?: string;
  maxDiscountAmount?: number;
  minOrderValue?: number;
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
export interface CampaignResponseDto {
  id: string;
  name: string;
  description: string | null;
  targetSegment: string[];
  targetCountries: string[];
  targetCustomerTypes: string[];
  totalBudget: string | null;
  spentBudget: string;
  maxRedemptions: number | null;
  totalRedemptions: number;
  startsAt: Date;
  endsAt: Date;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
}

export interface CampaignListResponseDto {
  items: CampaignResponseDto[];
  total: number;
}

export interface PromoCodeResponseDto {
  id: string;
  campaignId: string | null;
  code: string;
  discountType: string;
  discountValue: string;
  currency: string;
  maxDiscountAmount: string | null;
  minOrderValue: string | null;
  maxUsesTotal: number | null;
  currentUsesTotal: number;
  maxUsesPerCustomer: number | null;
  validFrom: Date;
  validUntil: Date;
  applicableProductIds: string[];
  applicableCategoryIds: string[];
  excludedProductIds: string[];
  restrictToCustomerIds: string[];
  restrictToFirstOrder: boolean;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  deactivatedAt: Date | null;
}

export interface PromoCodeListResponseDto {
  items: PromoCodeResponseDto[];
  total: number;
}

export interface CampaignAnalyticsDto {
  campaignId: string;
  name: string;
  totalRedemptions: number;
  totalDiscountApplied: string;
  budgetUtilizationPercentage: number;
  topPerformingCodes: Array<{
    code: string;
    redemptions: number;
    discountApplied: string;
  }>;
}

export interface PromoUsageResponseDto {
  id: string;
  promoCodeId: string;
  orderId: string;
  customerId: string;
  discountApplied: string;
  usedAt: Date;
}

export interface PromoUsageListResponseDto {
  items: PromoUsageResponseDto[];
  total: number;
}
