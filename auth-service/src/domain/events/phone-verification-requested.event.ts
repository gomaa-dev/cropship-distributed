import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';

export type PhoneVerificationRequestedPayload = {
  userId: string;
  phoneNumber: string;
  otpCode: string;
};

export class PhoneVerificationRequestedEvent extends DomainEvent<PhoneVerificationRequestedPayload> {
  readonly eventName = 'PhoneVerificationRequested';
}


