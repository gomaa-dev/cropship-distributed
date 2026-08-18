import { IPaginatedResult, IPaginationOptions } from './base-query.service';

export interface AdminRefundSummary {
  id: string;
  orderId: string;
  orderNumber: string;
  amount: string;
  reason: string;
  status: string;
  requestedBy: string;
  createdAt: Date;
}

export interface IAdminRefundQueryService {
  getPendingRefunds(options: IPaginationOptions): Promise<IPaginatedResult<AdminRefundSummary>>;
  getRefundDetails(refundId: string): Promise<any>;
}

export const IAdminRefundQueryService = Symbol('IAdminRefundQueryService');
