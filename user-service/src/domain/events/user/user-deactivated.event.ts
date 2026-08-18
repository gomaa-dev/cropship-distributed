import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type UserDeactivatedPayload = {};

/**
 * UserDeactivated Domain Event
 * Represents user deactivation occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class UserDeactivatedEvent extends DomainEvent<UserDeactivatedPayload> {
  readonly eventName = 'UserDeactivated';

  override isLoggable(): boolean {
    return true;
  }
}





