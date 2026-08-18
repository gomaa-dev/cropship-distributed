import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type StockAddedPayload = {
  change: number;
  oldStockLevel: number;
  newStockLevel: number;
  reason: string;
  createdBy: string;
  notes?: string;
};

/**
 * StockAdded Domain Event
 * Represents stockAdded occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class StockAddedEvent extends DomainEvent<StockAddedPayload> {
  readonly eventName = 'StockAdded';

  public override isLoggable() {
    return true;
  }
}



