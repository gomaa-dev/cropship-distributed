import { IPaginatedResult, IPaginationOptions } from './base-query.service';

export interface PaymentSummary {
  id: string;
  orderId: string;
  orderNumber: string;
  amount: string;
  currency: string;
  status: string;
  createdAt: Date;
}

export interface RevenuePoint {
  date: string;
  amount: number;
}

export interface FinancialStats {
  totalRevenue: string;
  totalRefunds: string;
  pendingRefundsCount: number;
  periodLabel: string;
  revenueTrend: string;
  dailyBreakdown: RevenuePoint[];
}

export interface IAdminPaymentQueryService {
  getPayments(options: IPaginationOptions): Promise<IPaginatedResult<PaymentSummary>>;
  getFinancialStats(): Promise<FinancialStats>;
}

export const IAdminPaymentQueryService = Symbol('IAdminPaymentQueryService');
