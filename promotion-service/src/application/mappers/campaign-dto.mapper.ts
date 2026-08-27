import { CustomerType, UserCountry } from '@shared/domain/enums';

import { CampaignResponseDto } from '@shared/contracts/promotion/api/promotion-dtos';
import { PromotionCampaign } from '../../domain/aggregates/promotion-campaign.aggregate';

export class CampaignDtoMapper {
  static toResponse(campaign: PromotionCampaign): CampaignResponseDto {
    const props = campaign.toObject();
    return {
      id: props.id.value,
      name: props.name,
      description: props.description,
      targetSegment: props.targeting.targetSegment,
      targetCountries: props.targeting.targetCountries as UserCountry[],
      targetCustomerTypes: props.targeting.targetCustomerTypes as CustomerType[],
      totalBudget: props.budget.totalBudget?.cents.toString() ?? null,
      spentBudget: props.budget.spentBudget.cents.toString(),
      maxRedemptions: props.maxRedemptions,
      totalRedemptions: props.totalRedemptions,
      startsAt: props.schedule.validFrom,
      endsAt: props.schedule.validUntil,
      status: props.status,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      publishedAt: props.publishedAt,
    };
  }

  static toResponseMany(campaigns: PromotionCampaign[]): CampaignResponseDto[] {
    return campaigns.map((c) => this.toResponse(c));
  }
}


