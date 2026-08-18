import { AdCarouselEntitySchema } from 'generated/zod';
import { AdCarousel, AdCarouselProps } from '../../../domain/aggregates/ad-carousel.aggregate';
import { AdCarouselId } from '../../../domain/value-objects/ad-carousel-id.vo';

export interface AdCarouselPersistenceProps {
  id: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
  linkUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class AdCarouselPersistenceMapper {
  static toDomain(raw: unknown): AdCarousel {
    const validated = AdCarouselEntitySchema.parse(raw);

    const props: AdCarouselProps = {
      id: AdCarouselId.fromString(validated.id),
      imageUrl: validated.imageUrl,
      displayOrder: validated.displayOrder,
      isActive: validated.isActive,
      linkUrl: validated.linkUrl,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: validated.version,
    };

    return AdCarousel.rehydrate(props);
  }

  static toDomainMany(raw: unknown[]): AdCarousel[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(ad: AdCarousel): AdCarouselPersistenceProps {
    const props = ad.toObject();
    return {
      id: props.id.value,
      imageUrl: props.imageUrl,
      displayOrder: props.displayOrder,
      isActive: props.isActive,
      linkUrl: props.linkUrl,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }
}

