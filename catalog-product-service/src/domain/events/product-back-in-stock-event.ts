import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductBackInStockPayload = {
  availableLevel: number;
};

/**
 * ProductBackInStock Domain Event
 * Represents productBackInStock occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductBackInStockEvent extends DomainEvent<ProductBackInStockPayload> {
  readonly eventName = 'ProductBackInStock';
}



