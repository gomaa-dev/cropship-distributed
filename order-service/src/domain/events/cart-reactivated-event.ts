import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartReactivatedPayload = {
  reactivatedAt: Date;
  cartTotal: number;
  currency: string;
};

/**
 * CartReactivated Domain Event
 * Represents cartReactivated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartReactivatedEvent extends DomainEvent<CartReactivatedPayload> {
  readonly eventName = 'CartReactivated';
}

