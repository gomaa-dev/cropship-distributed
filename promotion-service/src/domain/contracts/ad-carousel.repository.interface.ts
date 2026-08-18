import { AdCarousel } from '../aggregates/ad-carousel.aggregate';
import { AdCarouselId } from '../value-objects/ad-carousel-id.vo';

export abstract class IAdCarouselRepository {
  abstract save(adCarousel: AdCarousel): Promise<void>;
  abstract findById(id: AdCarouselId): Promise<AdCarousel | null>;
  abstract findActiveOrdered(): Promise<AdCarousel[]>;
  abstract delete(id: AdCarouselId, version: number): Promise<void>;
}

