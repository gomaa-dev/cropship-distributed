import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartItemQuantityUpdatedPayload = {
  productId: string;
  oldQuantity: number;
  newQuantity: number;
  unitPrice: number;
  currency: string;
  cartTotal: number;
};

/**
 * CartItemQuantityUpdated Domain Event
 * Represents cartItemQuantityUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartItemQuantityUpdatedEvent extends DomainEvent<CartItemQuantityUpdatedPayload> {
  readonly eventName = 'CartItemQuantityUpdated';
}

