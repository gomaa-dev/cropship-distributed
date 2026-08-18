import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICampaignRepository } from '../../domain/contracts/campaign.repository.interface';
import { CAMPAIGN_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { PromotionCampaign } from '../../domain/aggregates/promotion-campaign.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateCampaignUseCase {
  constructor(
    @Inject(CAMPAIGN_REPO_TOKEN) private readonly repo: ICampaignRepository,
  ) {}

  async execute(dto: { name: string; description?: string; type?: string; startDate: Date; endDate: Date }) {
    const campaign = new PromotionCampaign({
      id: uuidv4(),
      name: dto.name,
      description: dto.description || '',
      type: dto.type || 'PERCENTAGE',
      status: 'DRAFT',
      startDate: dto.startDate,
      endDate: dto.endDate,
      createdAt: new Date(),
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
    const campaign = await this.repo.findById(dto.id as any);
    if (!campaign) throw new NotFoundException('Campaign not found');
    if (dto.name) (campaign as any).name = dto.name;
    if (dto.description) (campaign as any).description = dto.description;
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
    const campaign = await this.repo.findById(id);
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.publish();
    (campaign as any).status = 'ACTIVE';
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
    const campaign = await this.repo.findById(id);
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.pause();
    (campaign as any).status = 'PAUSED';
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
    const campaign = await this.repo.findById(id);
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.resume();
    (campaign as any).status = 'ACTIVE';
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
    const campaign = await this.repo.findById(id);
    if (!campaign) throw new NotFoundException('Campaign not found');
    campaign.cancel();
    (campaign as any).status = 'CANCELLED';
    await this.repo.save(campaign);
    return campaign;
  }
}


