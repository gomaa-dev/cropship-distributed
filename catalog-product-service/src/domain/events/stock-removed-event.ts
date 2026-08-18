import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type StockRemovedPayload = {
  quantity: number;
  oldStockLevel: number;
  newStockLevel: number;
  orderId: string | null;
  reason: string;
  createdBy: string;
  notes: string | null;
};

/**
 * StockRemoved Domain Event
 * Represents stockRemoved occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class StockRemovedEvent extends DomainEvent<StockRemovedPayload> {
  readonly eventName = 'StockRemoved';

  public override isLoggable() {
    return true;
  }
}



