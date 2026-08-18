import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type SocialLoginCompletedPayload = {
  providerType: string;
  isNewUser: boolean;
  wasAutoLinked: boolean;
};

export class SocialLoginCompletedEvent extends DomainEvent<SocialLoginCompletedPayload> {
  readonly eventName = 'SocialLoginCompleted';
}


