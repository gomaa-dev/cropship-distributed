import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IAdCarouselRepository } from '../../domain/contracts/ad-carousel.repository.interface';
import { CAROUSEL_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { AdCarousel } from '../../domain/aggregates/ad-carousel.aggregate';

@Injectable()
export class CreateAdCarouselUseCase {
  constructor(
    @Inject(CAROUSEL_REPO_TOKEN) private readonly repo: IAdCarouselRepository,
  ) {}

  async execute(dto: { title: string; imageUrl: string; actionUrl?: string; sortOrder?: number }) {
    const carousel = AdCarousel.create({
      imageUrl: dto.imageUrl,
      linkUrl: dto.actionUrl || null,
      displayOrder: dto.sortOrder || 0,
      isActive: true,
    });
    await this.repo.save(carousel);
    return carousel;
  }
}

@Injectable()
export class UpdateAdCarouselUseCase {
  constructor(
    @Inject(CAROUSEL_REPO_TOKEN) private readonly repo: IAdCarouselRepository,
  ) {}

  async execute(dto: { id: string; title?: string; imageUrl?: string; sortOrder?: number; isActive?: boolean }) {
    const carousel = await this.repo.findById(dto.id as any);
    if (!carousel) throw new NotFoundException('Carousel item not found');
    
    // In a real application, you'd add update methods to the aggregate.
    // For now, we update the properties that exist.
    const props = carousel.getOriginalState();
    let updated = false;
    
    if (dto.imageUrl !== undefined) {
      props.imageUrl = dto.imageUrl;
      updated = true;
    }
    if (dto.sortOrder !== undefined) {
      props.displayOrder = dto.sortOrder;
      updated = true;
    }
    if (dto.isActive !== undefined) {
      props.isActive = dto.isActive;
      updated = true;
    }
    
    if (updated) {
      const updatedCarousel = AdCarousel.rehydrate(props);
      await this.repo.save(updatedCarousel);
      return updatedCarousel;
    }
    
    return carousel;
  }
}
