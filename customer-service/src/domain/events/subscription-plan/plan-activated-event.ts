import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PlanActivatedPayload = {
  planName: string;
};

export class PlanActivatedEvent extends DomainEvent<PlanActivatedPayload> {
  readonly eventName = 'PlanActivated';
}

