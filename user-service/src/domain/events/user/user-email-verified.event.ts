import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type UserEmailVerifiedPayload = {
  email: string;
};

/**
 * UserEmailVerified Domain Event
 * Represents email verification occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class UserEmailVerifiedEvent extends DomainEvent<UserEmailVerifiedPayload> {
  readonly eventName = 'UserEmailVerified';

  override isLoggable(): boolean {
    return true;
  }
}




