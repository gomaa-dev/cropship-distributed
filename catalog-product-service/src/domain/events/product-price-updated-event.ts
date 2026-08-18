import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductPriceUpdatedPayload = {
  oldPrice: number;
  newPrice: number;
  oldPriceUnit: number;
  newPriceUnit: number;
  changedBy: string;
};

/**
 * ProductPriceUpdated Domain Event
 * Represents productPriceUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductPriceUpdatedEvent extends DomainEvent<ProductPriceUpdatedPayload> {
  readonly eventName = 'ProductPriceUpdated';
}



