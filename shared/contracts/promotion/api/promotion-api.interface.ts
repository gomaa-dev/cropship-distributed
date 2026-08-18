import { CreateCampaignRequestDto, CreatePromoCodeRequestDto } from './promotion-dtos';

export interface CampaignResponseDto {
  id: string;
  name: string;
  status: string;
}

export interface PromoCodeResponseDto {
  id: string;
  code: string;
  status: string;
}

export abstract class IPromotionApi {
  abstract createCampaign(command: CreateCampaignRequestDto): Promise<string>;
  abstract publishCampaign(campaignId: string, adminId: string): Promise<void>;
  abstract pauseCampaign(campaignId: string): Promise<void>;
  
  abstract createPromoCode(command: CreatePromoCodeRequestDto): Promise<string>;
  abstract deactivatePromoCode(promoCodeId: string, adminId: string): Promise<void>;
  abstract releasePromoUsage(promoCodeId: string): Promise<void>;
}

