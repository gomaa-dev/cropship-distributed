import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PlanBenefitRemovedPayload = {
  removedBenefit: string;
  remainingCount: number;
};

export class PlanBenefitRemovedEvent extends DomainEvent<PlanBenefitRemovedPayload> {
  readonly eventName = 'PlanBenefitRemoved';
}

