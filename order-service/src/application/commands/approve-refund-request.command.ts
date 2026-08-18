export interface ApproveRefundRequestCommand {
  readonly refundRequestId: string;
  readonly adminId: string;
  readonly notes?: string;
  readonly restockingFee?: bigint;
}
