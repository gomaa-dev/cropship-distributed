export interface ProcessRefundCommand {
  readonly refundRequestId: string;
  readonly orderId: string;
  readonly transactionId: string;
  readonly amount: bigint;
  readonly currency: string;
  readonly approvedBy: string;
}
