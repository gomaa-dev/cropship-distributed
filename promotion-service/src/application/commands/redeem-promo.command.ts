export interface RedeemPromoCommand {
  code: string;
  orderId: string;
  customerId: string;
  orderTotalBefore: bigint;
  orderTotalAfter: bigint;
  appliedAmount: bigint;
  currency: string;
  ipAddress?: string;
  userAgent?: string;
  isFirstOrder: boolean;
}
