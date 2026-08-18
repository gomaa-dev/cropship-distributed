import { Injectable } from '@nestjs/common';
import { PopularSearchesCacheService } from '../../infra/services/popular-searches-cache.service';

@Injectable()
export class GetPopularSearchesUseCase {
  constructor(
    private readonly popularCache: PopularSearchesCacheService,
  ) {}

  async execute(): Promise<{ term: string }[]> {
    const popular = await this.popularCache.getPopularSearches();
    return (popular || []).slice(0, 10);
  }
}

