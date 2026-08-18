import { StockAlert } from '../aggregates/stock-alert.aggregate';

export interface IStockAlertRepository {
  save(stockAlert: StockAlert): Promise<void>;
  findById(id: string): Promise<StockAlert | null>;
  findByCustomerId(customerId: string): Promise<StockAlert[]>;
  findActiveByProductId(productId: string): Promise<StockAlert[]>;
  delete(id: string): Promise<void>;
  countByCustomerId(customerId: string): Promise<number>;
  deactivateByProductId(productId: string): Promise<void>;
}


