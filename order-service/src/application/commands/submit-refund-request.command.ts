import { RefundReasonCategory } from '../../domain/enums/refund-reason-category.enum';

export interface SubmitRefundRequestCommand {
  readonly orderId: string;
  readonly paymentId: string;
  readonly amount: bigint;
  readonly reasonCategory: RefundReasonCategory;
  readonly reasonDetails?: string;
  readonly customerId: string;
}
