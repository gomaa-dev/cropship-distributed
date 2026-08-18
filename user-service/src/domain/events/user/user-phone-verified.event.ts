import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type UserPhoneVerifiedPayload = {
  phoneNumber: string;
};

/**
 * UserPhoneVerified Domain Event
 * Represents phone verification occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class UserPhoneVerifiedEvent extends DomainEvent<UserPhoneVerifiedPayload> {
  readonly eventName = 'UserPhoneVerified';

  override isLoggable(): boolean {
    return true;
  }
}




