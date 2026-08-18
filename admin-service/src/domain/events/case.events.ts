import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type CaseCreatedPayload = {
  caseNumber: string;
  type: string;
  priority: string;
  subjectType: string;
  subjectId: string;
  title: string;
  createdBy: string;
};

export class CaseCreatedEvent extends DomainEvent<CaseCreatedPayload> {
  readonly eventName = 'CaseCreated';
}

export type CaseStatusChangedPayload = {
  previousStatus: string | null;
  newStatus: string;
  changedBy: string;
  reason: string;
};

export class CaseStatusChangedEvent extends DomainEvent<CaseStatusChangedPayload> {
  readonly eventName = 'CaseStatusChanged';
}

export type SlaBreachDetectedPayload = {
  caseNumber: string;
  slaDeadline: Date;
};

export class SlaBreachDetectedEvent extends DomainEvent<SlaBreachDetectedPayload> {
  readonly eventName = 'SlaBreachDetected';
}

