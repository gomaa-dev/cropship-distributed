import { Injectable, Inject } from '@nestjs/common';
// cross module import removed
// cross module import removed
import { IAdminPromoGateway } from '../../contracts/admin-promo.gateway.interface';

@Injectable()
export class AdminPromoUseCase {
  constructor(
    @Inject(IAdminPromoGateway)
    private readonly promoGateway: IAdminPromoGateway,
  ) {}

  async createCampaign(command: import('@shared/contracts/promotion/api/promotion-dtos').CreateCampaignRequestDto): Promise<string> {
    return this.promoGateway.createCampaign(command);
  }

  async publishCampaign(campaignId: string, adminId: string): Promise<void> {
    await this.promoGateway.publishCampaign(campaignId, adminId);
  }

  async pauseCampaign(campaignId: string): Promise<void> {
    await this.promoGateway.pauseCampaign(campaignId);
  }

  async createPromoCode(command: import('@shared/contracts/promotion/api/promotion-dtos').CreatePromoCodeRequestDto): Promise<string> {
    return this.promoGateway.createPromoCode(command);
  }

  async deactivatePromoCode(promoCodeId: string, adminId: string): Promise<void> {
    await this.promoGateway.deactivatePromoCode(promoCodeId, adminId);
  }
}




