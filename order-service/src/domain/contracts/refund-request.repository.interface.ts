import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { RefundRequestId } from '@order/domain/value-objects/refund-request-id.vo';

import { RefundRequest } from '../aggregates/refund-request.entity';

export abstract class IRefundRequestRepository {
  abstract save(refundRequest: RefundRequest): Promise<void>;
  abstract findById(id: RefundRequestId): Promise<RefundRequest | null>;
  abstract findByOrderId(orderId: OrderId): Promise<RefundRequest[]>;
  abstract findPendingByOrderId(orderId: OrderId): Promise<RefundRequest[]>;
}


