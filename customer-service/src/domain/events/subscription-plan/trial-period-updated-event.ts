import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type TrialPeriodUpdatedPayload = {
  newTrialDays: number | null;
};

export class TrialPeriodUpdatedEvent extends DomainEvent<TrialPeriodUpdatedPayload> {
  readonly eventName = 'TrialPeriodUpdated';
}

