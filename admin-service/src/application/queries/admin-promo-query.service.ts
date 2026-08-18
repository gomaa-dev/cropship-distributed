import { IPaginatedResult, IPaginationOptions } from './base-query.service';

export interface CampaignSummary {
  id: string;
  name: string;
  status: string;
  startDate: Date;
  endDate: Date;
  totalBudget: string;
  spentBudget: string;
  usageCount: number;
}

export interface PromoCodeSummary {
  id: string;
  code: string;
  discountType: string;
  discountValue: number;
  usageCount: number;
  usageLimit: number | null;
  isActive: boolean;
  campaignName: string | null;
}

export interface PromoStats {
  activeCampaignsCount: number;
  totalRedemptions: number;
  totalDiscountGiven: string;
}

export interface IAdminPromoQueryService {
  getCampaigns(options: IPaginationOptions): Promise<IPaginatedResult<CampaignSummary>>;
  getPromoCodes(options: IPaginationOptions): Promise<IPaginatedResult<PromoCodeSummary>>;
  getPromoStats(): Promise<PromoStats>;
}

export const IAdminPromoQueryService = Symbol('IAdminPromoQueryService');
