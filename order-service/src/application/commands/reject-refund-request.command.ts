export interface RejectRefundRequestCommand {
  readonly refundRequestId: string;
  readonly adminId: string;
  readonly reason: string;
  readonly notes?: string;
}
