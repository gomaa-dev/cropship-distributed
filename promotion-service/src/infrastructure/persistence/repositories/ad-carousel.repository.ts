import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IAdCarouselRepository } from '../../../domain/contracts/ad-carousel.repository.interface';
import { AdCarousel, AdCarouselProps } from '../../../domain/aggregates/ad-carousel.aggregate';
import { AdCarouselId } from '../../../domain/value-objects/ad-carousel-id.vo';
import { AdCarouselPersistenceMapper, AdCarouselPersistenceProps } from '../mappers/ad-carousel-persistence.mapper';
import { AdCarouselPersistenceStrategy } from '../strategies/ad-carousel-persistence.strategy';

@Injectable()
export class AdCarouselRepository
  extends BaseRepository<
    AdCarousel,
    AdCarouselProps,
    AdCarouselPersistenceProps,
    AdCarouselPersistenceStrategy
  >
  implements IAdCarouselRepository
{
  constructor(prisma: PrismaService, strategy: AdCarouselPersistenceStrategy) {
    super(prisma, strategy, 'adCarouselEntity');
  }

  protected trackState(ad: AdCarousel): void {
    const props = AdCarouselPersistenceMapper.toPersistence(ad);
    this.snapshots.set(ad, props);
  }

  async findById(id: AdCarouselId): Promise<AdCarousel | null> {
    const raw = await this.prisma.adCarouselEntity.findUnique({
      where: { id: id.value },
    });

    if (!raw) return null;

    const ad = AdCarouselPersistenceMapper.toDomain(raw);
    this.trackState(ad);
    return ad;
  }

  async findActiveOrdered(): Promise<AdCarousel[]> {
    const raws = await this.prisma.adCarouselEntity.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });

    return raws.map((raw) => {
      const ad = AdCarouselPersistenceMapper.toDomain(raw);
      this.trackState(ad);
      return ad;
    });
  }

  async delete(id: AdCarouselId, version: number): Promise<void> {
    await this.prisma.adCarouselEntity.delete({
      where: { id: id.value, version },
    });
  }
}

