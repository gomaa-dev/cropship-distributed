import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartClearedPayload = {
  previousTotalPrice: number;
  previousItemsCount: number;
  previousTotalQuantity: number;
  currency: string;
};

/**
 * CartCleared Domain Event
 * Represents cartCleared occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartClearedEvent extends DomainEvent<CartClearedPayload> {
  readonly eventName = 'CartCleared';
}

