import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductReviewRemovedPayload = {
  customerId: string;
  newAverage: number;
  totalReviews: number;
};

/**
 * ProductReviewRemoved Domain Event
 * Represents productReviewRemoved occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductReviewRemovedEvent extends DomainEvent<ProductReviewRemovedPayload> {
  readonly eventName = 'ProductReviewRemoved';
}



