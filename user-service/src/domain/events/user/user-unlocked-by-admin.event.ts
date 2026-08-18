import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type UserUnlockedByAdminPayload = {};

/**
 * UserUnlockedByAdmin Domain Event
 * Triggered when an admin manually unlocks a user account
 */
export class UserUnlockedByAdminEvent extends DomainEvent<UserUnlockedByAdminPayload> {
  readonly eventName = 'UserUnlockedByAdmin';

  override isLoggable(): boolean {
    return true;
  }
}

