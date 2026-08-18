import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { PromotionCampaign, PromotionCampaignProps } from '../../../domain/aggregates';
import { CampaignPersistenceMapper, CampaignPersistenceProps } from '../mappers/campaign-persistence.mapper';

@Injectable()
export class CampaignPersistenceStrategy extends BasePersistenceStrategy<
  PromotionCampaign,
  PromotionCampaignProps,
  CampaignPersistenceProps,
  Prisma.PromotionCampaignEntityCreateInput,
  Prisma.PromotionCampaignEntityUpdateInput
> {
  toPrismaCreate(campaign: PromotionCampaign): Prisma.PromotionCampaignEntityCreateInput {
    const props = CampaignPersistenceMapper.toPersistence(campaign);

    return {
      id: props.id,
      name: props.name,
      description: props.description,
      targetSegment: props.targetSegment,
      targetCountries: props.targetCountries,
      targetCustomerTypes: props.targetCustomerTypes,
      totalBudget: props.totalBudget,
      spentBudget: props.spentBudget,
      maxRedemptions: props.maxRedemptions,
      totalRedemptions: props.totalRedemptions,
      startsAt: props.startsAt,
      endsAt: props.endsAt,
      status: props.status,
      createdBy: props.createdBy,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1,
    };
  }

  toPrismaUpdateWithDiff(
    campaign: PromotionCampaign,
    original: CampaignPersistenceProps,
  ): Prisma.PromotionCampaignEntityUpdateInput {
    const current = CampaignPersistenceMapper.toPersistence(campaign);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'createdAt', 'createdBy', 'version'],
      includeVersion: true,
    }) as Prisma.PromotionCampaignEntityUpdateInput;
  }
}

