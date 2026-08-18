import { CreateCampaignRequestDto, CreatePromoCodeRequestDto } from '@shared/contracts/promotion/api/promotion-dtos';

export abstract class IAdminPromoGateway {
  abstract createCampaign(command: CreateCampaignRequestDto): Promise<string>;
  abstract publishCampaign(campaignId: string, adminId: string): Promise<void>;
  abstract pauseCampaign(campaignId: string): Promise<void>;
  abstract createPromoCode(command: CreatePromoCodeRequestDto): Promise<string>;
  abstract deactivatePromoCode(promoCodeId: string, adminId: string): Promise<void>;
}
