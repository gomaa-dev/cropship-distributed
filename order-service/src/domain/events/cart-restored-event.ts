import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartRestoredPayload = {
  cartTotal: number;
  currency: string;
  itemCount: number;
};

/**
 * CartRestored Domain Event
 * Represents cartRestored occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartRestoredEvent extends DomainEvent<CartRestoredPayload> {
  readonly eventName = 'CartRestored';
}

