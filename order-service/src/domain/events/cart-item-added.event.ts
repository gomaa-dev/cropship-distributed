import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartItemAddedPayload = {
  productId: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  cartTotal: number;
};

export class CartItemAddedEvent extends DomainEvent<CartItemAddedPayload> {
  readonly eventName = 'CartItemAdded';
}

