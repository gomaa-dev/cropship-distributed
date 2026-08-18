import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type StockLowWarningPayload = {
  stockLevel: number;
};

/**
 * StockLowWarning Domain Event
 * Represents stockLowWarning occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class StockLowWarningEvent extends DomainEvent<StockLowWarningPayload> {
  readonly eventName = 'StockLowWarning';
}



