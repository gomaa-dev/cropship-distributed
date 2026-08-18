// @ts-nocheck
export interface ISearchHistoryRepository {
  save(history: any): Promise<void>;
  findByUserId(userId: string): Promise<any[]>;
  clearByUserId(userId: string): Promise<void>;
}
