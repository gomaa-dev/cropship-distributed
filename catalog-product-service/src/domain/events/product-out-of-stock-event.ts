import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductOutOfStockPayload = {
  orderId: string;
};

/**
 * ProductOutOfStock Domain Event
 * Represents productOutOfStock occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductOutOfStockEvent extends DomainEvent<ProductOutOfStockPayload> {
  readonly eventName = 'ProductOutOfStock';
}



