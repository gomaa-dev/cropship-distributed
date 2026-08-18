import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductReviewAddedPayload = {
  customerId: string;
  comment: string | null;
  rating: number;
  newAverage: number;
  totalReviews: number;
};

/**
 * ProductReviewAdded Domain Event
 * Represents productReviewAdded occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductReviewAddedEvent extends DomainEvent<ProductReviewAddedPayload> {
  readonly eventName = 'ProductReviewAdded';
}



