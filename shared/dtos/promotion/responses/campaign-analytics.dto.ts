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
