import { Injectable } from '@nestjs/common';

import { Money } from '@shared/domain/value-object/money.vo';

import { ICampaignRepository } from '../../domain/contracts/campaign.repository.interface';
import { CampaignNotFoundException } from '../../domain/exceptions/promotion.exceptions';
import { CampaignBudget, CampaignId, ValidityWindow } from '../../domain/value-objects';
import { UpdateCampaignCommand } from '../commands/update-campaign.command';

@Injectable()
export class UpdateCampaignUseCase {
  constructor(private readonly campaignRepository: ICampaignRepository) {}

  async execute(command: UpdateCampaignCommand): Promise<void> {
    const campaign = await this.campaignRepository.findById(CampaignId.fromString(command.id as any));
    if (!campaign) {
      throw new CampaignNotFoundException({ id: command.id });
    }

    campaign.update({
      name: command.name,
      description: command.description,
      targeting:
        command.targetSegment || command.targetCountries || command.targetCustomerTypes
          ? {
              targetSegment: command.targetSegment ?? campaign.toObject().targeting.targetSegment,
              targetCountries:
                command.targetCountries ?? campaign.toObject().targeting.targetCountries,
              targetCustomerTypes:
                command.targetCustomerTypes ?? campaign.toObject().targeting.targetCustomerTypes,
            }
          : undefined,
      budget:
        command.totalBudget !== undefined
          ? CampaignBudget.rehydrate(
              Money.fromCents(command.totalBudget),
              campaign.budget.spentBudget,
            )
          : undefined,
      schedule:
        command.startsAt || command.endsAt
          ? ValidityWindow.create(
              command.startsAt ?? campaign.schedule.validFrom,
              command.endsAt ?? campaign.schedule.validUntil,
            )
          : undefined,
      updatedBy: command.updatedBy,
    });

    await this.campaignRepository.save(campaign);
  }
}


