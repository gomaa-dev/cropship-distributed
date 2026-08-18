import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type SocialProviderUnlinkedPayload = {
  providerType: string;
  providerUserId: string;
};

export class SocialProviderUnlinkedEvent extends DomainEvent<SocialProviderUnlinkedPayload> {
  readonly eventName = 'SocialProviderUnlinked';
}


