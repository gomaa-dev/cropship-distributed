import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PlanNameUpdatedPayload = {
  oldName: string;
  newName: string;
};

export class PlanNameUpdatedEvent extends DomainEvent<PlanNameUpdatedPayload> {
  readonly eventName = 'PlanNameUpdated';
}

