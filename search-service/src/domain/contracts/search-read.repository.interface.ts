export interface SearchFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  limit?: number;
  offset?: number;
}

export interface ISearchIndexReadRepository {
  search(query: string, filters?: SearchFilters): Promise<any[]>;
  autocomplete(prefix: string): Promise<string[]>;
  getAnalytics(): Promise<any>;
}
