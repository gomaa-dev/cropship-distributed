import { Inject, Injectable, Logger } from '@nestjs/common';

import { SearchProductsDto } from '../../application/dtos/search-products.dto';
import type { ISearchAnalyticsRepository } from '../../domain/contracts/search-analytics.repository.interface';
import type { ISearchRepository } from '../../domain/contracts/search.repository.interface';
import { SearchProductsResult } from '../../domain/contracts/search.repository.interface';
import { SearchTerm } from '../../domain/aggregates/value-objects/search-term.vo';
import { SearchHistoryRepository } from '../../infrastructure/persistence/repositories/search-history.repository';

@Injectable()
export class SearchProductsUseCase {
  private readonly logger = new Logger(SearchProductsUseCase.name);

  constructor(
    @Inject('ISearchRepository')
    private readonly searchRepo: ISearchRepository,
    private readonly historyRepo: SearchHistoryRepository,
    @Inject('ISearchAnalyticsRepository')
    private readonly analyticsRepo: ISearchAnalyticsRepository,
  ) {}

  async execute(dto: SearchProductsDto, userId?: string): Promise<SearchProductsResult> {
    const searchTerm = SearchTerm.create(dto.q);

    const result = await this.searchRepo.searchProducts(
      searchTerm.toString(),
      {
        categoryId: dto.categoryId,
        minPrice: dto.minPrice,
        maxPrice: dto.maxPrice,
        inStock: dto.inStock,
      },
      dto.sort,
      {
        page: dto.page,
        limit: dto.limit,
      },
    );

    void Promise.all([
      this.analyticsRepo.upsertSearchTerm(searchTerm.toString(), result.meta.total === 0),
      userId
        ? this.historyRepo.save(userId, searchTerm.toString(), result.meta.total)
        : Promise.resolve(),
    ]).catch((err) =>
      this.logger.error(
        {
          searchTerm: searchTerm.toString(),
          userId,
          err: err instanceof Error ? err : new Error(String(err)),
        },
        'Search side effects failed',
      ),
    );

    return result;
  }
}



