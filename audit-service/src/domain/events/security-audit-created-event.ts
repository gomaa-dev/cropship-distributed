import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type SecurityAuditCreatedPayload = {
  eventType: string;
  userId: string;
  ipAddress: string;
  sessionId: string | null;
};

export class SecurityAuditCreatedEvent extends DomainEvent<SecurityAuditCreatedPayload> {
  readonly eventName = 'SecurityAuditCreated';
}

