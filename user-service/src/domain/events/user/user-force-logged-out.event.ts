import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type UserForceLoggedOutByAdminPayload = {
  revocationReason: string;
  sessionCount: number;
};

/**
 * UserForceLoggedOutByAdmin Domain Event
 * Triggered when an admin manually logs out a user from all sessions
 */
export class UserForceLoggedOutByAdminEvent extends DomainEvent<UserForceLoggedOutByAdminPayload> {
  readonly eventName = 'UserForceLoggedOutByAdmin';

  override isLoggable(): boolean {
    return true;
  }
}

