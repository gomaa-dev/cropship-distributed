import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CartDeletedPayload = {
  deletedBy: string | null;
  finalCartTotal: number;
  currency: string;
};

/**
 * CartDeleted Domain Event
 * Represents cartDeleted occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class CartDeletedEvent extends DomainEvent<CartDeletedPayload> {
  readonly eventName = 'CartDeleted';
}

