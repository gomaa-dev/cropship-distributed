import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartAbandonedPayload = {
  cartTotal: number;
  currency: string;
  itemCount: number;
};

/**
 * CartAbandoned Domain Event
 * Represents cartAbandoned occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartAbandonedEvent extends DomainEvent<CartAbandonedPayload> {
  readonly eventName = 'CartAbandoned';
}

