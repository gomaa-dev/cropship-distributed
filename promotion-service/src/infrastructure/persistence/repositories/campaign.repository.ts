import { Injectable } from '@nestjs/common';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { ICampaignRepository } from '../../../domain/contracts/campaign.repository.interface';
import { PromotionCampaign, PromotionCampaignProps } from '../../../domain/aggregates';
import { CampaignId } from '../../../domain/value-objects';
import {
  CampaignPersistenceMapper,
  CampaignPersistenceProps,
} from '../mappers/campaign-persistence.mapper';
import { CampaignPersistenceStrategy } from '../strategies/campaign-persistence.strategy';

@Injectable()
export class CampaignRepository
  extends BaseRepository<
    PromotionCampaign,
    PromotionCampaignProps,
    CampaignPersistenceProps,
    CampaignPersistenceStrategy
  >
  implements ICampaignRepository
{
  constructor(prisma: PrismaService, strategy: CampaignPersistenceStrategy) {
    super(prisma, strategy, 'promotionCampaignEntity');
  }

  protected trackState(campaign: PromotionCampaign): void {
    const props = CampaignPersistenceMapper.toPersistence(campaign);
    this.snapshots.set(campaign, props);
  }

  async findById(id: CampaignId): Promise<PromotionCampaign | null> {
    const raw = await this.prisma.promotionCampaignEntity.findUnique({
      where: { id: id.value },
    });

    if (!raw) return null;

    const campaign = CampaignPersistenceMapper.toDomain(raw);
    this.trackState(campaign);
    return campaign;
  }

  async exists(id: CampaignId): Promise<boolean> {
    const count = await this.prisma.promotionCampaignEntity.count({
      where: { id: id.value },
    });
    return count > 0;
  }

  async delete(id: CampaignId, version: number): Promise<void> {
    await this.prisma.promotionCampaignEntity.delete({
      where: { id: id.value, version },
    });
  }
}

