import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { OrderWithRelations } from '../../infrastructure/mappers/order-persistence.mapper';
import { Order } from '../aggregates/order.aggregate';

export abstract class IOrderRepository {
  abstract save(order: Order): Promise<void>;
  abstract findById(id: OrderId): Promise<Order | null>;
  abstract findByIdempotencyKey(key: string): Promise<Order | null>;
  abstract findByIdWithRelations(id: OrderId): Promise<OrderWithRelations | null>;
  abstract findByIdempotencyKeyWithRelations(key: string): Promise<OrderWithRelations | null>;
  abstract getNextOrderNumberForYear(year: number): Promise<string>;
  // [PAYMOB_DISABLED] - kept for rollback, do not remove
  // abstract findByPaymentLinkId(paymentLinkId: string): Promise<Order | null>;
  // abstract findByPaymentLinkIdWithRelations(paymentLinkId: string): Promise<OrderWithRelations | null>;
}


