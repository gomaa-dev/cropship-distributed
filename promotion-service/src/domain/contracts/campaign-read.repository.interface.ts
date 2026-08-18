export interface ICampaignReadRepository {
  findById(id: string): Promise<any | null>;
  findActive(): Promise<any[]>;
  findAll(params?: { limit?: number; offset?: number }): Promise<any[]>;
}
