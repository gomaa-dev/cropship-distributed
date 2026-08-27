import { GetAdCarouselUseCase } from '@modules/promotion/application/use-cases/get-ad-carousel.usecase';
import { AdCarousel } from '@modules/promotion/domain/models/ad-carousel.aggregate';

describe('GetAdCarouselUseCase (Behavioral)', () => {
  let useCase: GetAdCarouselUseCase;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = {
      findActiveOrdered: jest.fn(),
    };
    useCase = new GetAdCarouselUseCase(mockRepo);
  });

  it('should successfully get active and ordered ad carousel list', async () => {
    const ads = [
      AdCarousel.create({ imageUrl: 'img1.png', displayOrder: 1 }),
      AdCarousel.create({ imageUrl: 'img2.png', displayOrder: 2 }),
    ];
    mockRepo.findActiveOrdered.mockResolvedValue(ads);

    const result = await useCase.execute();

    expect(result).toHaveLength(2);
    expect(result[0].imageUrl).toBe('img1.png');
    expect(result[1].imageUrl).toBe('img2.png');
    expect(mockRepo.findActiveOrdered).toHaveBeenCalledTimes(1);
  });
});
