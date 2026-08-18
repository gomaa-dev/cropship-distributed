export interface IOrderReadRepository {
  findById(id: string): Promise<any | null>;
  findByCustomerId(customerId: string): Promise<any[]>;
}
