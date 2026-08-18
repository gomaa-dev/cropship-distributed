import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICarouselRepository } from '../../domain/contracts/carousel.repository.interface';
import { ICarouselReadRepository } from '../../domain/contracts/carousel-read.repository.interface';
import { CAROUSEL_REPO_TOKEN, CAROUSEL_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { AdCarousel } from '../../domain/aggregates/ad-carousel.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateAdCarouselUseCase {
  constructor(
    @Inject(CAROUSEL_REPO_TOKEN) private readonly repo: ICarouselRepository,
  ) {}

  async execute(dto: { title: string; imageUrl: string; actionUrl?: string; sortOrder?: number }) {
    const carousel = new AdCarousel({
      id: uuidv4(),
      title: dto.title,
      imageUrl: dto.imageUrl,
      actionUrl: dto.actionUrl || '',
      sortOrder: dto.sortOrder || 0,
      isActive: true,
      createdAt: new Date(),
    });
    await this.repo.save(carousel);
    return carousel;
  }
}

@Injectable()
export class UpdateAdCarouselUseCase {
  constructor(
    @Inject(CAROUSEL_REPO_TOKEN) private readonly repo: ICarouselRepository,
  ) {}

  async execute(dto: { id: string; title?: string; imageUrl?: string; sortOrder?: number; isActive?: boolean }) {
    const carousel = await this.repo.findById(dto.id as any);
    if (!carousel) throw new NotFoundException('Carousel item not found');
    if (dto.title !== undefined) (carousel as any).title = dto.title;
    if (dto.imageUrl !== undefined) (carousel as any).imageUrl = dto.imageUrl;
    if (dto.sortOrder !== undefined) (carousel as any).sortOrder = dto.sortOrder;
    if (dto.isActive !== undefined) (carousel as any).isActive = dto.isActive;
    await this.repo.save(carousel);
    return carousel;
  }
}

@Injectable()
export class GetActiveAdCarouselsUseCase {
  constructor(
    @Inject(CAROUSEL_READ_REPO_TOKEN) private readonly readRepo: ICarouselReadRepository,
  ) {}

  async execute() {
    return this.readRepo.findActive();
  }
}


