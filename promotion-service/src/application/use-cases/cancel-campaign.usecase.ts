import { Injectable } from '@nestjs/common';

import { ICampaignRepository } from '../../domain/contracts/campaign.repository.interface';
import { CampaignNotFoundException } from '../../domain/exceptions/promotion.exceptions';
import { CampaignId } from '../../domain/value-objects';

@Injectable()
export class CancelCampaignUseCase {
  constructor(private readonly campaignRepository: ICampaignRepository) {}

  async execute(id: string, adminId: string): Promise<void> {
    const campaign = await this.campaignRepository.findById(CampaignId.fromString(id));
    if (!campaign) {
      throw new CampaignNotFoundException({ id });
    }

    campaign.cancel(adminId);

    await this.campaignRepository.save(campaign);
  }
}

