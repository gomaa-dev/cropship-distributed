export interface INotificationDispatchReadRepository {
  findById(id: string): Promise<any | null>;
  findByCorrelation(correlationId: string): Promise<any[]>;
}
