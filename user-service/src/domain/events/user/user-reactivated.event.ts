import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type UserReactivatedPayload = {};

/**
 * UserReactivated Domain Event
 * Represents user reactivation occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class UserReactivatedEvent extends DomainEvent<UserReactivatedPayload> {
  readonly eventName = 'UserReactivated';

  override isLoggable(): boolean {
    return true;
  }
}




