import { Injectable } from '@nestjs/common';

import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { IPromoCodeRepository } from '../../../domain/contracts/promo-code.repository.interface';
import { PromoCode, PromoCodeProps } from '../../../domain/aggregates';
import { PromoCodeValue } from '../../../domain/value-objects';
import {
  PromoCodePersistenceMapper,
  PromoCodePersistenceProps,
} from '../mappers/promo-code-persistence.mapper';
import { PromoCodePersistenceStrategy } from '../strategies/promo-code-persistence.strategy';

@Injectable()
export class PromoCodeRepository
  extends BaseRepository<
    PromoCode,
    PromoCodeProps,
    PromoCodePersistenceProps,
    PromoCodePersistenceStrategy
  >
  implements IPromoCodeRepository
{
  constructor(prisma: PrismaService, strategy: PromoCodePersistenceStrategy) {
    super(prisma, strategy, 'promoCodeEntity');
  }

  protected trackState(promoCode: PromoCode): void {
    const props = PromoCodePersistenceMapper.toPersistence(promoCode);
    this.snapshots.set(promoCode, props);
  }

  async findById(id: PromoCodeId): Promise<PromoCode | null> {
    const raw = await this.prisma.promoCodeEntity.findUnique({
      where: { id: id.value },
    });

    if (!raw) return null;

    const promoCode = PromoCodePersistenceMapper.toDomain(raw);
    this.trackState(promoCode);
    return promoCode;
  }

  async findByCode(code: PromoCodeValue): Promise<PromoCode | null> {
    const raw = await this.prisma.promoCodeEntity.findUnique({
      where: { code: code.value },
    });

    if (!raw) return null;

    const promoCode = PromoCodePersistenceMapper.toDomain(raw);
    this.trackState(promoCode);
    return promoCode;
  }

  async exists(id: PromoCodeId): Promise<boolean> {
    const count = await this.prisma.promoCodeEntity.count({
      where: { id: id.value },
    });
    return count > 0;
  }
}

