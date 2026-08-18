import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type StockLevelUpdatedPayload = {
  minStock: number;
  maxStock: number | null;
};

/**
 * StockLevelUpdated Domain Event
 * Represents stockLevelUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class StockLevelUpdatedEvent extends DomainEvent<StockLevelUpdatedPayload> {
  readonly eventName = 'StockLevelUpdated';
}



