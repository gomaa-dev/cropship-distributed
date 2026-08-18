import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PlanDeactivatedPayload = {
  planName: string;
};

export class PlanDeactivatedEvent extends DomainEvent<PlanDeactivatedPayload> {
  readonly eventName = 'PlanDeactivated';
}

