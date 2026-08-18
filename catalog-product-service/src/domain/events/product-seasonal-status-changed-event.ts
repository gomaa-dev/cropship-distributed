import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductSeasonalStatusChangedPayload = {
  isSeasonal: boolean;
};

/**
 * ProductSeasonalStatusChanged Domain Event
 * Represents productSeasonalStatusChanged occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductSeasonalStatusChangedEvent extends DomainEvent<ProductSeasonalStatusChangedPayload> {
  readonly eventName = 'ProductSeasonalStatusChanged';
}



