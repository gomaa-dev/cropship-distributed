import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductFeaturedPayload = {
  stockStatus: string;
  isFeatured: boolean;
};

/**
 * ProductFeatured Domain Event
 * Represents productFeatured occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductFeaturedEvent extends DomainEvent<ProductFeaturedPayload> {
  readonly eventName = 'ProductFeatured';
}



