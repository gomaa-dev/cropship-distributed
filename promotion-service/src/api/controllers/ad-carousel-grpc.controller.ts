import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { GetAdCarouselUseCase } from '../../application/use-cases/get-ad-carousel.usecase';
import { AdCarouselResponseDto } from '@shared/dtos/promotion/responses/ad-carousel.dto';

export interface EmptyPayload {}

@Controller()
export class AdCarouselGrpcController {
  constructor(private readonly getAdCarouselUseCase: GetAdCarouselUseCase) {}

  @GrpcMethod('PromotionService', 'AdCarouselGetCarousel')
  async getCarousel(_data: EmptyPayload): Promise<AdCarouselResponseDto[]> {
    const ads = await this.getAdCarouselUseCase.execute();
    return ads.map((ad) => {
      const obj = ad.toObject();
      return {
        id: obj.id.value,
        imageUrl: obj.imageUrl,
        displayOrder: obj.displayOrder,
        linkUrl: obj.linkUrl,
      };
    });
  }
}
