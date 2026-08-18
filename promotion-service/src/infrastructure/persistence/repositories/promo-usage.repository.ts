import { Injectable } from '@nestjs/common';

import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { IPromoUsageRepository } from '../../../domain/contracts/promo-usage.repository.interface';
import { PromoUsage } from '../../../domain/aggregates';
import { PromoUsageId } from '../../../domain/value-objects';
import { PromoUsagePersistenceMapper } from '../mappers/promo-usage-persistence.mapper';

@Injectable()
export class PromoUsageRepository implements IPromoUsageRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(usage: PromoUsage): Promise<void> {
    const { promoCode: _, order: __, ...data } = PromoUsagePersistenceMapper.toPersistence(usage);
    await this.prisma.promoUsageEntity.create({ data });
  }

  async findById(id: PromoUsageId): Promise<PromoUsage | null> {
    const raw = await this.prisma.promoUsageEntity.findUnique({
      where: { id: id.value },
    });

    if (!raw) return null;

    return PromoUsagePersistenceMapper.toDomain(raw);
  }

  async countByPromoCodeId(promoCodeId: PromoCodeId): Promise<number> {
    return this.prisma.promoUsageEntity.count({
      where: { promoCodeId: promoCodeId.value },
    });
  }

  async countByCustomerId(promoCodeId: PromoCodeId, customerId: UserId): Promise<number> {
    return this.prisma.promoUsageEntity.count({
      where: {
        promoCodeId: promoCodeId.value,
        customerId: customerId.value,
      },
    });
  }

  async findByPromoCodeId(promoCodeId: PromoCodeId): Promise<PromoUsage[]> {
    const raw = await this.prisma.promoUsageEntity.findMany({
      where: { promoCodeId: promoCodeId.value },
      orderBy: { usedAt: 'desc' },
    });
    return PromoUsagePersistenceMapper.toDomainMany(raw);
  }
}

