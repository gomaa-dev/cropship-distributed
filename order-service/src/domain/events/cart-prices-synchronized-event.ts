import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartPricesSynchronizedPayload = {
  updatedItemsCount: number;
  oldTotal: number;
  newTotal: number;
  currency: string;
};

export class CartPricesSynchronizedEvent extends DomainEvent<CartPricesSynchronizedPayload> {
  readonly eventName = 'CartPricesSynchronized';
}

