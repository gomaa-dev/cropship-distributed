// @ts-nocheck
export interface IProductIndexRepository {
  save(product: any): Promise<void>;
  findById(id: string): Promise<any | null>;
  search(term: string, filters?: any): Promise<any[]>;
  delete(id: string): Promise<void>;
}
