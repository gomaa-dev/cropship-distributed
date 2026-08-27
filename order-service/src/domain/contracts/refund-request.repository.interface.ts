import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { RefundRequestId } from '@shared/domain/value-object/refund-request-id.vo';

import { RefundRequest } from '../aggregates/refund-request.entity';

export abstract class IRefundRequestRepository {
  abstract save(refundRequest: RefundRequest): Promise<void>;
  abstract findById(id: RefundRequestId): Promise<RefundRequest | null>;
  abstract findByOrderId(orderId: OrderId): Promise<RefundRequest[]>;
  abstract findPendingByOrderId(orderId: OrderId): Promise<RefundRequest[]>;
}


