import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type ProductActivatedPayload = Record<string, never>;

/**
 * ProductActivated Domain Event
 * Represents productActivated occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class ProductActivatedEvent extends DomainEvent<ProductActivatedPayload> {
  readonly eventName = 'ProductActivated';
}



