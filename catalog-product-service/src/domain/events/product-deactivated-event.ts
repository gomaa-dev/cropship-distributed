import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductDeactivatedPayload = {};

/**
 * ProductDeactivated Domain Event
 * Represents productDeactivated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductDeactivatedEvent extends DomainEvent<ProductDeactivatedPayload> {
  readonly eventName = 'ProductDeactivated';
}



