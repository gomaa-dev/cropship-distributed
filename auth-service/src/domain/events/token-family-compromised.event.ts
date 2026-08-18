import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type TokenFamilyCompromisedPayload = {
  userId: string;
  tokenFamily: string;
  detectedAt: Date;
  ipAddress: string | null;
};

export class TokenFamilyCompromisedEvent extends DomainEvent<TokenFamilyCompromisedPayload> {
  readonly eventName = 'TokenFamilyCompromised';
}

