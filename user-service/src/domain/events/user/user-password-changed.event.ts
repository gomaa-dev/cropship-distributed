import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type UserPasswordChangedPayload = {};

/**
 * UserPasswordChanged Domain Event
 * Represents password change occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class UserPasswordChangedEvent extends DomainEvent<UserPasswordChangedPayload> {
  readonly eventName = 'UserPasswordChanged';

  override isLoggable(): boolean {
    return true;
  }
}



