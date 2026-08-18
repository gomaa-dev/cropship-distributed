import {
  CampaignListResponseDto,
  CampaignResponseDto,
  PromoCodeListResponseDto,
  CampaignAnalyticsDto,
  PromoUsageListResponseDto
} from './promotion-dtos';

export interface IPromotionQueryService {
  listCampaigns(page?: number, limit?: number): Promise<CampaignListResponseDto>;
  getCampaignById(id: string): Promise<CampaignResponseDto | null>;
  listPromoCodes(campaignId?: string, page?: number, limit?: number): Promise<PromoCodeListResponseDto>;
  getCampaignAnalytics(campaignId: string): Promise<CampaignAnalyticsDto>;
  getPromoUsageHistory(promoCodeId: string, page?: number, limit?: number): Promise<PromoUsageListResponseDto>;
}
