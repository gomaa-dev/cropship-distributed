import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type StockReservedPayload = {
  orderId: string;
  quantity: number;
  reservedTotal: number;
  newAvailableLevel: number;
  currentLevel: number;
  stockStatus: 'OUT_OF_STOCK' | 'CRITICAL' | 'REORDER' | 'NORMAL';
};

/**
 * StockReserved Domain Event
 * Represents stockReserved occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class StockReservedEvent extends DomainEvent<StockReservedPayload> {
  readonly eventName = 'StockReserved';
}

