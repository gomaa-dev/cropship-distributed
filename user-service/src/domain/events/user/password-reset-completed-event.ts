import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type PasswordResetCompletedPayload = {};

/**
 * PasswordResetCompleted Domain Event
 */
export class PasswordResetCompletedEvent extends DomainEvent<PasswordResetCompletedPayload> {
  readonly eventName = 'PasswordResetCompleted';

  override isLoggable(): boolean {
    return true;
  }
}




