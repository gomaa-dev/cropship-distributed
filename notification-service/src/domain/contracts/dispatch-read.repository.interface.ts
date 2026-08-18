export interface IDispatchReadRepository {
  findById(id: string): Promise<any | null>;
  findByCorrelation(correlationId: string): Promise<any[]>;
}
