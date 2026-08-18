import { Injectable, Inject } from '@nestjs/common';
import type { ISearchAnalyticsRepository } from '../../domain/contracts/search-analytics.repository.interface';
import { SearchAnalyticsDto } from '../../application/dtos/search-analytics.dto';

@Injectable()
export class GetSearchAnalyticsUseCase {
  constructor(
    @Inject('ISearchAnalyticsRepository')
    private readonly repository: ISearchAnalyticsRepository,
  ) {}

  async execute(dto: SearchAnalyticsDto) {
    const limit = dto.limit || 10;

    const [topSearches, trendingSearches, zeroResultSearches] = await Promise.all([
      this.repository.getTopSearches(limit),
      this.repository.getTrendingSearches(limit),
      this.repository.getZeroResultSearches(limit),
    ]);

    return {
      topSearches,
      trendingSearches,
      zeroResultSearches,
    };
  }
}



