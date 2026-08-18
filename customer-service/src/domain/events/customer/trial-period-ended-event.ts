import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type TrialPeriodEndedPayload = {
  planId: string;
  billingReference: string;
  wasConverted: boolean;
  planName: string;
};

export class TrialPeriodEndedEvent extends DomainEvent<TrialPeriodEndedPayload> {
  readonly eventName = 'TrialPeriodEnded';
}

