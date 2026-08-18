import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type SocialProviderLinkedPayload = {
  providerType: string;
  providerUserId: string;
};

export class SocialProviderLinkedEvent extends DomainEvent<SocialProviderLinkedPayload> {
  readonly eventName = 'SocialProviderLinked';
}


