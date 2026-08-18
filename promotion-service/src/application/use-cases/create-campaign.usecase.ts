import { Injectable } from '@nestjs/common';

import { Money } from '@shared/domain/value-object/money.vo';

import { ICampaignRepository } from '../../domain/contracts/campaign.repository.interface';
import { PromotionCampaign } from '../../domain/aggregates/promotion-campaign.aggregate';
import { CampaignBudget, ValidityWindow } from '../../domain/value-objects';
import { CreateCampaignCommand } from '../commands/create-campaign.command';

@Injectable()
export class CreateCampaignUseCase {
  constructor(private readonly campaignRepository: ICampaignRepository) {}

  async execute(command: CreateCampaignCommand): Promise<PromotionCampaign> {
    const campaign = PromotionCampaign.create({
      name: command.name,
      description: command.description,
      targeting: {
        targetSegment: command.targetSegment,
        targetCountries: command.targetCountries,
        targetCustomerTypes: command.targetCustomerTypes,
      },
      budget: CampaignBudget.create(
        command.totalBudget !== undefined ? Money.fromCents(command.totalBudget) : null,
      ),
      schedule: ValidityWindow.create(command.startsAt, command.endsAt),
      createdBy: command.createdBy,
      maxRedemptions: command.maxRedemptions,
    });

    await this.campaignRepository.save(campaign);
    return campaign;
  }
}

