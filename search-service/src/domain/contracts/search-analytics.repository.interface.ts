export interface TopSearch {
  term: string;
  count: number;
  weeklyCount: number;
}

export interface TrendingSearch {
  term: string;
  weeklyCount: number;
  growth: number;
}

export interface ZeroResultSearch {
  term: string;
  count: number;
}

export interface ISearchAnalyticsRepository {
  upsertSearchTerm(term: string, isZeroResult: boolean): Promise<void>;
  getTopSearches(limit: number): Promise<TopSearch[]>;
  getZeroResultSearches(limit: number): Promise<ZeroResultSearch[]>;
  getTrendingSearches(limit: number): Promise<TrendingSearch[]>;
}

