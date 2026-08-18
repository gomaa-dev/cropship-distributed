import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { CampaignListResponseDto } from '../../application/dtos/responses/campaign-list.dto';
import { PromoCodeListResponseDto } from '../../application/dtos/responses/promo-code-list.dto';
import { CampaignAnalyticsDto } from '../../application/dtos/responses/campaign-analytics.dto';
import { CampaignResponseDto } from '../../application/dtos/responses/campaign.dto';
import { PromoUsageListResponseDto } from '../../application/dtos/responses/promo-usage-list.dto';
import { CampaignDtoMapper } from '../mappers/campaign-dto.mapper';
import { PromoCodeDtoMapper } from '../mappers/promo-code-dto.mapper';
import { PromoUsageDtoMapper } from '../mappers/promo-usage-dto.mapper';
import { CampaignPersistenceMapper } from '../../infrastructure/persistence/mappers/campaign-persistence.mapper';
import { PromoCodePersistenceMapper } from '../../infrastructure/persistence/mappers/promo-code-persistence.mapper';
import { PromoUsagePersistenceMapper } from '../../infrastructure/persistence/mappers/promo-usage-persistence.mapper';

@Injectable()
export class PromotionQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async listCampaigns(page: number = 1, limit: number = 10): Promise<CampaignListResponseDto> {
    const skip = (page - 1) * limit;
    const [raw, total] = await Promise.all([
      this.prisma.promotionCampaignEntity.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.promotionCampaignEntity.count(),
    ]);

    const campaigns = CampaignPersistenceMapper.toDomainMany(raw);
    return {
      items: CampaignDtoMapper.toResponseMany(campaigns),
      total,
    };
  }

  async getCampaignById(id: string): Promise<CampaignResponseDto | null> {
    const raw = await this.prisma.promotionCampaignEntity.findUnique({
      where: { id },
    });
    if (!raw) return null;
    return CampaignDtoMapper.toResponse(CampaignPersistenceMapper.toDomain(raw));
  }

  async listPromoCodes(campaignId?: string, page: number = 1, limit: number = 10): Promise<PromoCodeListResponseDto> {
    const skip = (page - 1) * limit;
    const where = campaignId ? { campaignId } : {};
    
    const [raw, total] = await Promise.all([
      this.prisma.promoCodeEntity.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.promoCodeEntity.count({ where }),
    ]);

    const codes = PromoCodePersistenceMapper.toDomainMany(raw);
    return {
      items: PromoCodeDtoMapper.toResponseMany(codes),
      total,
    };
  }

  async getCampaignAnalytics(campaignId: string): Promise<CampaignAnalyticsDto> {
    const campaignRaw = await this.prisma.promotionCampaignEntity.findUnique({
      where: { id: campaignId },
      include: {
        promoCodes: {
          include: {
            usages: true
          }
        }
      }
    });

    if (!campaignRaw) throw new Error('Campaign not found');

    const totalRedemptions = campaignRaw.totalRedemptions;
    const totalDiscountApplied = campaignRaw.spentBudget;
    
    const budgetUtilizationPercentage = campaignRaw.totalBudget 
      ? Number((campaignRaw.spentBudget * 10000n) / campaignRaw.totalBudget) / 100
      : 0;

    const topPerformingCodes = campaignRaw.promoCodes
      .map(code => ({
        code: code.code,
        redemptions: code.currentUsageCount,
        discountApplied: code.usages.reduce((acc, u) => acc + u.discountApplied, 0n).toString()
      }))
      .sort((a, b) => b.redemptions - a.redemptions)
      .slice(0, 5);

    return {
      campaignId,
      name: campaignRaw.name,
      totalRedemptions,
      totalDiscountApplied: totalDiscountApplied.toString(),
      budgetUtilizationPercentage,
      topPerformingCodes
    };
  }

  async getPromoUsageHistory(promoCodeId: string, page: number = 1, limit: number = 10): Promise<PromoUsageListResponseDto> {
    const skip = (page - 1) * limit;
    const [raw, total] = await Promise.all([
      this.prisma.promoUsageEntity.findMany({
        where: { promoCodeId },
        skip,
        take: limit,
        orderBy: { usedAt: 'desc' },
      }),
      this.prisma.promoUsageEntity.count({ where: { promoCodeId } }),
    ]);

    const usages = PromoUsagePersistenceMapper.toDomainMany(raw);
    return {
      items: PromoUsageDtoMapper.toResponseMany(usages),
      total
    };
  }
}

