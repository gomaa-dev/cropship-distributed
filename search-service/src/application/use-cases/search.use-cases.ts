import { Injectable, Inject } from '@nestjs/common';
import { IProductIndexRepository } from '../../domain/contracts/product-index.repository.interface';
import { ISearchHistoryRepository } from '../../domain/contracts/search-history.repository.interface';
import { IPopularSearchesRepository } from '../../domain/contracts/popular-searches.repository.interface';
import { ISearchIndexReadRepository } from '../../domain/contracts/search-read.repository.interface';
import { SEARCH_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class SearchProductsUseCase {
  constructor(
    @Inject('IProductIndexRepository') private readonly productRepo: IProductIndexRepository,
    @Inject('ISearchHistoryRepository') private readonly historyRepo: ISearchHistoryRepository,
    @Inject('IPopularSearchesRepository') private readonly popularRepo: IPopularSearchesRepository
  ) {}

  async execute(userId: string, term: string, filters: any): Promise<any[]> {
    const results = await this.productRepo.search(term, filters);
    if (userId) {
      await this.historyRepo.save({
        id: uuidv4(),
        userId,
        searchTerm: term,
        resultCount: results.length,
        searchedAt: new Date()
      });
    }
    await this.popularRepo.incrementCount(term);
    return results;
  }
}

@Injectable()
export class AutocompleteUseCase {
  constructor(
    @Inject(SEARCH_READ_REPO_TOKEN) private readonly readRepo: ISearchIndexReadRepository,
  ) {}

  async execute(term: string): Promise<string[]> {
    return this.readRepo.autocomplete(term);
  }
}

@Injectable()
export class GetSearchHistoryUseCase {
  constructor(
    @Inject('ISearchHistoryRepository') private readonly historyRepo: ISearchHistoryRepository
  ) {}
  async execute(userId: string): Promise<any[]> {
    return this.historyRepo.findByUserId(userId);
  }
}

@Injectable()
export class ClearSearchHistoryUseCase {
  constructor(
    @Inject('ISearchHistoryRepository') private readonly historyRepo: ISearchHistoryRepository
  ) {}
  async execute(userId: string): Promise<void> {
    await this.historyRepo.clearByUserId(userId);
  }
}

@Injectable()
export class GetPopularSearchesUseCase {
  constructor(
    @Inject('IPopularSearchesRepository') private readonly popularRepo: IPopularSearchesRepository
  ) {}
  async execute(limit: number): Promise<any[]> {
    return this.popularRepo.getPopular(limit);
  }
}

@Injectable()
export class GetSearchAnalyticsUseCase {
  constructor(
    @Inject(SEARCH_READ_REPO_TOKEN) private readonly readRepo: ISearchIndexReadRepository,
  ) {}

  async execute(): Promise<any> {
    return this.readRepo.getAnalytics();
  }
}

