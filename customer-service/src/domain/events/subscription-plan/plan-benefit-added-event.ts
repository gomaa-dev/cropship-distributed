import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PlanBenefitAddedPayload = {
  benefit: string;
  currentBenefitsCount: number;
};

export class PlanBenefitAddedEvent extends DomainEvent<PlanBenefitAddedPayload> {
  readonly eventName = 'PlanBenefitAdded';
}

