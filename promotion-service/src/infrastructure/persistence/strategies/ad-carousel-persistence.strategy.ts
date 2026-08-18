import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { AdCarousel, AdCarouselProps } from '../../../domain/aggregates/ad-carousel.aggregate';
import { AdCarouselPersistenceMapper, AdCarouselPersistenceProps } from '../mappers/ad-carousel-persistence.mapper';

@Injectable()
export class AdCarouselPersistenceStrategy extends BasePersistenceStrategy<
  AdCarousel,
  AdCarouselProps,
  AdCarouselPersistenceProps,
  Prisma.AdCarouselEntityCreateInput,
  Prisma.AdCarouselEntityUpdateInput
> {
  toPrismaCreate(ad: AdCarousel): Prisma.AdCarouselEntityCreateInput {
    const props = AdCarouselPersistenceMapper.toPersistence(ad);

    return {
      id: props.id,
      imageUrl: props.imageUrl,
      displayOrder: props.displayOrder,
      isActive: props.isActive,
      linkUrl: props.linkUrl,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1,
    };
  }

  toPrismaUpdateWithDiff(
    ad: AdCarousel,
    original: AdCarouselPersistenceProps,
  ): Prisma.AdCarouselEntityUpdateInput {
    const current = AdCarouselPersistenceMapper.toPersistence(ad);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'createdAt', 'version'],
      includeVersion: true,
    }) as Prisma.AdCarouselEntityUpdateInput;
  }
}

