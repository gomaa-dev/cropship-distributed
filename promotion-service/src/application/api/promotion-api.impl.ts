import { Injectable } from '@nestjs/common';
import { IPromotionApi } from '@shared/contracts/promotion/api/promotion-api.interface';
import { CreateCampaignUseCase } from '../use-cases/create-campaign.usecase';
import { PublishCampaignUseCase } from '../use-cases/publish-campaign.usecase';
import { PauseCampaignUseCase } from '../use-cases/pause-campaign.usecase';
import { CreatePromoCodeUseCase } from '../use-cases/create-promo-code.usecase';
import { DeactivatePromoCodeUseCase } from '../use-cases/deactivate-promo-code.usecase';
import { CreateCampaignRequestDto } from '@shared/contracts/promotion/api/promotion-dtos';
import { PublishCampaignCommand } from '../commands/publish-campaign.command';
import { CreatePromoCodeRequestDto } from '@shared/contracts/promotion/api/promotion-dtos';
import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { PromoCodeId } from '../../domain/value-objects/promo-code-id.vo';

@Injectable()
export class PromotionApi implements IPromotionApi {
  constructor(
    private readonly createCampaignUseCase: CreateCampaignUseCase,
    private readonly publishCampaignUseCase: PublishCampaignUseCase,
    private readonly pauseCampaignUseCase: PauseCampaignUseCase,
    private readonly createPromoCodeUseCase: CreatePromoCodeUseCase,
    private readonly deactivatePromoCodeUseCase: DeactivatePromoCodeUseCase,
    private readonly promoCodeRepository: IPromoCodeRepository,
  ) {}

  async createCampaign(command: CreateCampaignRequestDto): Promise<string> {
    const campaign = await this.createCampaignUseCase.execute(command as any);
    return campaign.id.value;
  }

  async publishCampaign(campaignId: string, adminId: string): Promise<void> {
    await this.publishCampaignUseCase.execute({ id: campaignId, adminId });
  }

  async pauseCampaign(campaignId: string): Promise<void> {
    await this.pauseCampaignUseCase.execute(campaignId);
  }

  async createPromoCode(command: CreatePromoCodeRequestDto): Promise<string> {
    const promoCode = await this.createPromoCodeUseCase.execute(command as any);
    return promoCode.id.value;
  }

  async deactivatePromoCode(promoCodeId: string, adminId: string): Promise<void> {
    await this.deactivatePromoCodeUseCase.execute(promoCodeId, adminId);
  }

  async releasePromoUsage(promoCodeId: string): Promise<void> {
    const promoCode = await this.promoCodeRepository.findById(
      PromoCodeId.fromString(promoCodeId),
    );

    if (promoCode) {
      promoCode.decrementUsage();
      await this.promoCodeRepository.save(promoCode);
    }
  }
}





