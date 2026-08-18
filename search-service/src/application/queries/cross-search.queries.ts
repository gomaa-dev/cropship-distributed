import { Injectable, Inject } from '@nestjs/common';
import { ISearchIndexReadRepository } from '../../domain/contracts/search-read.repository.interface';
import { SEARCH_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class SearchCustomersQuery {
  constructor(
    @Inject(SEARCH_READ_REPO_TOKEN) private readonly readRepo: ISearchIndexReadRepository,
  ) {}

  async execute(term: string): Promise<any[]> {
    return this.readRepo.search(term, { category: 'CUSTOMERS' });
  }
}

@Injectable()
export class SearchOrdersQuery {
  constructor(
    @Inject(SEARCH_READ_REPO_TOKEN) private readonly readRepo: ISearchIndexReadRepository,
  ) {}

  async execute(term: string): Promise<any[]> {
    return this.readRepo.search(term, { category: 'ORDERS' });
  }
}

@Injectable()
export class SearchSuppliersQuery {
  constructor(
    @Inject(SEARCH_READ_REPO_TOKEN) private readonly readRepo: ISearchIndexReadRepository,
  ) {}

  async execute(term: string): Promise<any[]> {
    return this.readRepo.search(term, { category: 'SUPPLIERS' });
  }
}

