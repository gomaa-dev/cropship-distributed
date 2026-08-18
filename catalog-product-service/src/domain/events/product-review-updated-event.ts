import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductReviewUpdatedPayload = {
  customerId: string;
  oldRating: number;
  newRating: number;
  newAverage: number;
  comment: string | null;
};

/**
 * ProductReviewUpdated Domain Event
 * Represents productReviewUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductReviewUpdatedEvent extends DomainEvent<ProductReviewUpdatedPayload> {
  readonly eventName = 'ProductReviewUpdated';
}



