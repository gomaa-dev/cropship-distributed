import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartItemRemovedPayload = {
  productId: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  cartTotal: number;
};

/**
 * CartItemRemoved Domain Event
 * Represents cartItemRemoved occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartItemRemovedEvent extends DomainEvent<CartItemRemovedPayload> {
  readonly eventName = 'CartItemRemoved';
}

