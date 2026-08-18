import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type StockReservationReleasedPayload = {
  orderId: string;
  quantity: number;
  newAvailableLevel: number;
  reason: string;
};

/**
 * StockReservationReleased Domain Event
 * Represents stockReservationReleased occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class StockReservationReleasedEvent extends DomainEvent<StockReservationReleasedPayload> {
  readonly eventName = 'StockReservationReleased';
}



