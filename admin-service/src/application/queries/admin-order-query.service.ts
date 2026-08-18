import { IPaginatedResult, IPaginationOptions } from './base-query.service';

export interface AdminOrderSummary {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  totalAmount: string;
  status: string;
  createdAt: Date;
}

export interface IAdminOrderQueryService {
  getPendingOrders(
    options: IPaginationOptions & { search?: string },
  ): Promise<IPaginatedResult<AdminOrderSummary>>;
  getOrderDetails(orderId: string): Promise<any>;
}

export const IAdminOrderQueryService = Symbol('IAdminOrderQueryService');
