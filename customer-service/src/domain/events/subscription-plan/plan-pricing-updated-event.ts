import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PlanPricingUpdatedPayload = {
  oldPrice: string;
  newPrice: string;
};

export class PlanPricingUpdatedEvent extends DomainEvent<PlanPricingUpdatedPayload> {
  readonly eventName = 'PlanPricingUpdated';
}

