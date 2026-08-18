import { DomainEvent } from '@shared/domain/base/domain-event.base';

export class PasswordResetRequestedEvent extends DomainEvent {
  eventName = 'cropship.auth.password-reset-requested';
  constructor(aggregateId: string, payload: { userId: string; email: string; resetToken: string }) { super(aggregateId, payload); }
}

export class TokenFamilyCompromisedEvent extends DomainEvent {
  eventName = 'cropship.auth.token-family-compromised';
  constructor(aggregateId: string, payload: { userId: string; familyId: string }) { super(aggregateId, payload); }
}

export class SocialLoginCompletedEvent extends DomainEvent {
  eventName = 'cropship.auth.social-login-completed';
  constructor(aggregateId: string, payload: { userId: string; provider: string; email: string }) { super(aggregateId, payload); }
}

export class SocialProviderLinkedEvent extends DomainEvent {
  eventName = 'cropship.auth.social-provider-linked';
  constructor(aggregateId: string, payload: { userId: string; provider: string; providerUserId: string }) { super(aggregateId, payload); }
}

export class SocialProviderUnlinkedEvent extends DomainEvent {
  eventName = 'cropship.auth.social-provider-unlinked';
  constructor(aggregateId: string, payload: { userId: string; provider: string }) { super(aggregateId, payload); }
}

export class PhoneVerificationRequestedEvent extends DomainEvent {
  eventName = 'cropship.auth.phone-verification-requested';
  constructor(aggregateId: string, payload: { userId: string; phoneNumber: string; verificationCode: string }) { super(aggregateId, payload); }
}

export class PasswordChangedEvent extends DomainEvent {
  eventName = 'cropship.auth.password-changed';
  constructor(aggregateId: string, payload: { userId: string }) { super(aggregateId, payload); }
}

export class PasswordResetCompletedEvent extends DomainEvent {
  eventName = 'cropship.auth.password-reset-completed';
  constructor(aggregateId: string, payload: { userId: string }) { super(aggregateId, payload); }
}

