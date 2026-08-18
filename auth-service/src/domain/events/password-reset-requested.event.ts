import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type PasswordResetRequestedPayload = {
  userId: string;
  email: string | null;
  resetToken: string;
};

export class PasswordResetRequestedEvent extends DomainEvent<PasswordResetRequestedPayload> {
  readonly eventName = 'PasswordResetRequested';
}
