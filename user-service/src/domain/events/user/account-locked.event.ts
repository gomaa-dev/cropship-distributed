import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type AccountLockedPayload = {
  lockedUntil: Date;
  reason: string;
};

/**
 * AccountLocked Domain Event
 * Triggered when a user account is locked due to multiple failed login attempts
 */
export class AccountLockedEvent extends DomainEvent<AccountLockedPayload> {
  readonly eventName = 'AccountLocked';

  override isLoggable(): boolean {
    return true;
  }
}

