import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductNameUpdatedPayload = {
  oldNameEn: string;
  newNameEn: string;
  oldNameAr: string;
  newNameAr: string;
};

/**
 * ProductNameUpdated Domain Event
 * Represents productNameUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductNameUpdatedEvent extends DomainEvent<ProductNameUpdatedPayload> {
  readonly eventName = 'ProductNameUpdated';
};



