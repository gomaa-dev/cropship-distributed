import { Injectable } from '@nestjs/common';
import { IAdCarouselRepository } from '../../domain/contracts/ad-carousel.repository.interface';
import { AdCarousel } from '../../domain/aggregates/ad-carousel.aggregate';

@Injectable()
export class GetAdCarouselUseCase {
  constructor(private readonly adCarouselRepository: IAdCarouselRepository) {}

  async execute(): Promise<AdCarousel[]> {
    return await this.adCarouselRepository.findActiveOrdered();
  }
}

