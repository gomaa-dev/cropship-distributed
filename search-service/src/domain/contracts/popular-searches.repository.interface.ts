// @ts-nocheck
export interface IPopularSearchesRepository {
  incrementCount(term: string): Promise<void>;
  getPopular(limit: number): Promise<any[]>;
}
