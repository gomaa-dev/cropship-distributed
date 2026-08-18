import { Prisma } from '@prisma/client';
import { PromotionCampaignEntitySchema } from 'generated/zod';

import { CampaignStatus, CustomerType, UserCountry } from '@shared/domain/enums';
import { Money } from '@shared/domain/value-object/money.vo';

import {
  PromotionCampaign,
  PromotionCampaignProps,
} from '../../../domain/aggregates/promotion-campaign.aggregate';
import { CampaignBudget, CampaignId, ValidityWindow } from '../../../domain/value-objects';

interface AdminIdentity {
  [key: string]: string | undefined;
  adminId?: string;
  email?: string;
}

export interface CampaignPersistenceProps {
  id: string;
  name: string;
  description: string | null;
  targetSegment: string[];
  targetCountries: UserCountry[];
  targetCustomerTypes: CustomerType[];
  totalBudget: bigint | null;
  spentBudget: bigint;
  maxRedemptions: number | null;
  totalRedemptions: number;
  startsAt: Date;
  endsAt: Date;
  status: CampaignStatus;
  createdBy: Prisma.InputJsonValue;
  updatedBy: Prisma.InputJsonValue | null;
  publishedBy: Prisma.InputJsonValue | null;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
  version: number;
  promoCodes?: Prisma.PromoCodeEntityCreateWithoutCampaignInput[];
}

export class CampaignPersistenceMapper {
  static toDomain(raw: unknown): PromotionCampaign {
    const validated = PromotionCampaignEntitySchema.parse(raw);
    const createdBy = validated.createdBy as AdminIdentity;
    const updatedBy = validated.updatedBy as AdminIdentity | null;
    const publishedBy = validated.publishedBy as AdminIdentity | null;

    const props: PromotionCampaignProps = {
      id: CampaignId.fromString(validated.id),
      name: validated.name,
      description: validated.description,
      targeting: {
        targetSegment: validated.targetSegment,
        targetCountries: validated.targetCountries as UserCountry[],
        targetCustomerTypes: validated.targetCustomerTypes as CustomerType[],
      },
      budget: CampaignBudget.rehydrate(
        validated.totalBudget !== null ? Money.fromCents(validated.totalBudget) : null,
        Money.fromCents(validated.spentBudget),
      ),
      schedule: ValidityWindow.create(validated.startsAt, validated.endsAt),
      status: validated.status as CampaignStatus,
      maxRedemptions: validated.maxRedemptions,
      totalRedemptions: validated.totalRedemptions,
      createdBy: createdBy.adminId || createdBy.email || 'unknown',
      updatedBy: updatedBy ? updatedBy.adminId || updatedBy.email || null : null,
      publishedBy: publishedBy ? publishedBy.adminId || publishedBy.email || null : null,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      publishedAt: validated.publishedAt,
      version: validated.version,
    };

    return PromotionCampaign.rehydrate(props);
  }

  static toDomainMany(raw: unknown[]): PromotionCampaign[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(campaign: PromotionCampaign): CampaignPersistenceProps {
    return {
      id: campaign.id.value,
      name: campaign.name,
      description: campaign.description,
      targetSegment: campaign.targeting.targetSegment,
      targetCountries: campaign.targeting.targetCountries as UserCountry[],
      targetCustomerTypes: campaign.targeting.targetCustomerTypes as CustomerType[],
      totalBudget: campaign.budget.totalBudget?.cents ?? null,
      spentBudget: campaign.budget.spentBudget.cents,
      maxRedemptions: campaign.maxRedemptions,
      totalRedemptions: campaign.totalRedemptions,
      startsAt: campaign.schedule.validFrom,
      endsAt: campaign.schedule.validUntil,
      status: campaign.status,
      createdBy: { adminId: campaign.createdBy },
      updatedBy: campaign.updatedBy ? { adminId: campaign.updatedBy } : null,
      publishedBy: campaign.publishedBy ? { adminId: campaign.publishedBy } : null,
      createdAt: campaign.createdAt,
      updatedAt: campaign.updatedAt,
      publishedAt: campaign.publishedAt,
      version: campaign.version,
    };
  }
}

