import { Injectable } from '@nestjs/common';

import { ICampaignRepository } from '../../domain/contracts/campaign.repository.interface';
import { CampaignNotFoundException } from '../../domain/exceptions/promotion.exceptions';
import { CampaignId } from '../../domain/value-objects';
import { PublishCampaignCommand } from '../commands/publish-campaign.command';

@Injectable()
export class PublishCampaignUseCase {
  constructor(private readonly campaignRepository: ICampaignRepository) {}

  async execute(command: PublishCampaignCommand): Promise<void> {
    const campaign = await this.campaignRepository.findById(CampaignId.fromString(command.id as any));
    if (!campaign) {
      throw new CampaignNotFoundException({ id: command.id });
    }

    campaign.publish(command.adminId);

    await this.campaignRepository.save(campaign);
  }
}


