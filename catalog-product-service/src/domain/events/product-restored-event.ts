import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductRestoredPayload = {
  sku: string | null;
  restoredBy?: string | null;
};

/**
 * ProductRestored Domain Event
 * Represents productRestored occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductRestoredEvent extends DomainEvent<ProductRestoredPayload> {
  readonly eventName = 'ProductRestored';
}



