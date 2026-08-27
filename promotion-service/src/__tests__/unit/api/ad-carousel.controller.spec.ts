import { AdCarouselController } from '@modules/promotion/api/controllers/ad-carousel.controller';
import { AdCarousel } from '@modules/promotion/domain/models/ad-carousel.aggregate';

describe('AdCarouselController (Unit)', () => {
  let controller: AdCarouselController;
  let mockUseCase: any;

  beforeEach(() => {
    mockUseCase = {
      execute: jest.fn(),
    };
    controller = new AdCarouselController(mockUseCase);
  });

  it('should return a list of active ad carousel response DTOs', async () => {
    const ads = [
      AdCarousel.create({ imageUrl: 'img1.png', displayOrder: 1, linkUrl: 'http://link1.com' }),
      AdCarousel.create({ imageUrl: 'img2.png', displayOrder: 2, linkUrl: null }),
    ];
    mockUseCase.execute.mockResolvedValue(ads);

    const result = await controller.getCarousel();

    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      id: ads[0].id.value,
      imageUrl: 'img1.png',
      displayOrder: 1,
      linkUrl: 'http://link1.com',
    });
    expect(result[1]).toEqual({
      id: ads[1].id.value,
      imageUrl: 'img2.png',
      displayOrder: 2,
      linkUrl: null,
    });
    expect(mockUseCase.execute).toHaveBeenCalledTimes(1);
  });
});
