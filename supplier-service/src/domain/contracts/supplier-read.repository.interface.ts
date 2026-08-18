export interface ISupplierReadRepository {
  findById(id: string): Promise<any | null>;
  listSuppliers(params?: { limit?: number; offset?: number }): Promise<any[]>;
}
