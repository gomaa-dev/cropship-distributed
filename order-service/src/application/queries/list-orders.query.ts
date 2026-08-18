import { OrderStatus } from '../../domain/enums/order-status.enum';

export interface ListOrdersQuery {
  customerId: string;
  status?: OrderStatus;
  page?: number;
  limit?: number;
}
