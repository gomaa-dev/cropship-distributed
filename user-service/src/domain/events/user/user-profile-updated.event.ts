import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { UserCountry } from '../../enums/prisma-enums';

export type UserProfileUpdatedPayload = {
  changes: {
    email?: string | null;
    name?: string;
    phoneNumber?: string;
    country?: UserCountry;
    role?: string;
    preferredLanguage?: string;
    timezone?: string;
  };
};

/**
 * UserProfileUpdated Domain Event
 * Represents profile update occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
export class UserProfileUpdatedEvent extends DomainEvent<UserProfileUpdatedPayload> {
  readonly eventName = 'UserProfileUpdated';

  override isLoggable(): boolean {
    return true;
  }
}

