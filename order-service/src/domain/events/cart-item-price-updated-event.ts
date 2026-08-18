import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartItemPriceUpdatedPayload = {
  productId: string;
  oldUnitPrice: number;
  newUnitPrice: number;
  currency: string;
  cartTotal: number;
};

/**
 * CartItemPriceUpdated Domain Event
 * Represents cartItemPriceUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartItemPriceUpdatedEvent extends DomainEvent<CartItemPriceUpdatedPayload> {
  readonly eventName = 'CartItemPriceUpdated';
}

