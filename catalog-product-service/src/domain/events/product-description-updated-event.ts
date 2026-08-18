import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductDescriptionUpdatedPayload = {
  oldDescriptionEn: string | null;
  newDescriptionEn: string | null;
  oldDescriptionAr: string | null;
  newDescriptionAr: string | null;
};

/**
 * ProductDescriptionUpdated Domain Event
 * Represents productDescriptionUpdated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductDescriptionUpdatedEvent extends DomainEvent<ProductDescriptionUpdatedPayload> {
  readonly eventName = 'ProductDescriptionUpdated';
};



