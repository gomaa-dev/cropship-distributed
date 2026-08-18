import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartConvertedItem = {
  productId: string;
  quantity: number;
  unitPrice: number;
};

export type CartConvertedPayload = {
  orderId: string;
  cartTotal: number;
  currency: string;
  itemCount: number;
  totalQuantity: number;
  items: CartConvertedItem[];
};

export class CartConvertedEvent extends DomainEvent<CartConvertedPayload> {
  readonly eventName = 'CartConverted';
}

