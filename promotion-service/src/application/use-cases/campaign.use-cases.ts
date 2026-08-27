// @ts-nocheck
import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICampaignRepository } from '../../domain/contracts/campaign.repository.interface';
import { CAMPAIGN_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { PromotionCampaign } from '../../domain/aggregates/promotion-campaign.aggregate';
import { CampaignBudget, ValidityWindow, CampaignId } from '../../domain/value-objects';
import { Money } from '@shared/domain/value-object/money.vo';

@Injectable()
export class CreateCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(dto: { name: string; description?: string; type?: string; startDate: Date; endDate: Date }) {
    const campaign = PromotionCampaign.create({
      name: dto.name,
      description: dto.description || '',
      targeting: { targetSegment: [], targetCountries: [], targetCustomerTypes: [] },
      budget: CampaignBudget.create(Money.fromCents(10000, 'USD')), // Dummy
      schedule: ValidityWindow.create(dto.startDate, dto.endDate),
      createdBy: 'system',
    });
    await this.repo.save(campaign);
    return campaign;
  }
}

@Injectable()
export class UpdateCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(dto: { id: string; name?: string; description?: string }) {
    const campaign = await this.repo.findById(CampaignId.create(dto.id));
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.update({
      name: dto.name,
      description: dto.description,
      updatedBy: 'system',
    });
    await this.repo.save(campaign);
    return campaign;
  }
}

@Injectable()
export class PublishCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(id: string) {
    const campaign = await this.repo.findById(CampaignId.create(id));
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.publish('system');
    await this.repo.save(campaign);
    return campaign;
  }
}

@Injectable()
export class PauseCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(id: string) {
    const campaign = await this.repo.findById(CampaignId.create(id));
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.pause();
    await this.repo.save(campaign);
    return campaign;
  }
}

@Injectable()
export class ResumeCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(id: string) {
    const campaign = await this.repo.findById(CampaignId.create(id));
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.resume();
    await this.repo.save(campaign);
    return campaign;
  }
}

@Injectable()
export class CancelCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(id: string) {
    const campaign = await this.repo.findById(CampaignId.create(id));
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.cancel('system');
    await this.repo.save(campaign);
    return campaign;
  }
}


