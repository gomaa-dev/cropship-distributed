import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductCategoryUpdatedPayload = {
  oldCategory: string;
  newCategory: string;
};

/**
 * ProductCategoryUpdated Domain Event
 * Represents productCategoryUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductCategoryUpdatedEvent extends DomainEvent<ProductCategoryUpdatedPayload> {
  readonly eventName = 'ProductCategoryUpdated';
}



