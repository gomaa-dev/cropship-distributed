export interface IPromoCodeReadRepository {
  findByCode(code: string): Promise<any | null>;
  findById(id: string): Promise<any | null>;
  findAll(params?: { limit?: number; offset?: number }): Promise<any[]>;
}
