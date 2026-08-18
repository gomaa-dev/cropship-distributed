import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductSKUUpdatedPayload = {
  oldSku: string;
  newSku: string;
};

/**
 * ProductSKUUpdated Domain Event
 * Represents productSkuUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductSKUUpdatedEvent extends DomainEvent<ProductSKUUpdatedPayload> {
  readonly eventName = 'ProductSKUUpdated';
}



