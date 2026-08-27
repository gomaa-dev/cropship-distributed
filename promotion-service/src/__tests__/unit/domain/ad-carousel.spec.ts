import { AdCarousel } from '@modules/promotion/domain/models/ad-carousel.aggregate';
import { AdCarouselId } from '@modules/promotion/domain/value-objects/ad-carousel-id.vo';

describe('AdCarousel (Domain)', () => {
  it('should create an ad carousel instance correctly', () => {
    const data = {
      imageUrl: 'https://cdn.cropship.com/ads/carousel-ad-1.webp',
      displayOrder: 1,
      isActive: true,
      linkUrl: 'https://cropship.com/promo/summer-sale',
    };

    const ad = AdCarousel.create(data);

    expect(ad.id).toBeInstanceOf(AdCarouselId);
    expect(ad.imageUrl).toBe(data.imageUrl);
    expect(ad.displayOrder).toBe(data.displayOrder);
    expect(ad.isActive).toBe(true);
    expect(ad.linkUrl).toBe(data.linkUrl);
    expect(ad.createdAt).toBeInstanceOf(Date);
    expect(ad.updatedAt).toBeInstanceOf(Date);
    expect(ad.version).toBe(1);
  });

  it('should rehydrate an ad carousel instance correctly', () => {
    const id = AdCarouselId.create();
    const now = new Date();
    const props = {
      id,
      imageUrl: 'https://cdn.cropship.com/ads/carousel-ad-2.webp',
      displayOrder: 2,
      isActive: false,
      linkUrl: null,
      createdAt: now,
      updatedAt: now,
      version: 5,
    };

    const ad = AdCarousel.rehydrate(props);

    expect(ad.id.equals(id)).toBe(true);
    expect(ad.imageUrl).toBe(props.imageUrl);
    expect(ad.displayOrder).toBe(props.displayOrder);
    expect(ad.isActive).toBe(false);
    expect(ad.linkUrl).toBeNull();
    expect(ad.createdAt).toBe(now);
    expect(ad.updatedAt).toBe(now);
    expect(ad.version).toBe(5);
  });

  it('should return props object from toObject()', () => {
    const ad = AdCarousel.create({
      imageUrl: 'https://cdn.cropship.com/ads/carousel-ad-1.webp',
      displayOrder: 1,
    });

    const props = ad.toObject();

    expect(props.id).toBe(ad.id);
    expect(props.imageUrl).toBe(ad.imageUrl);
    expect(props.displayOrder).toBe(ad.displayOrder);
    expect(props.isActive).toBe(true);
    expect(props.linkUrl).toBeNull();
    expect(props.version).toBe(1);
  });
});
