export interface ICartReadRepository {
  findByCustomerId(customerId: string): Promise<any | null>;
}
