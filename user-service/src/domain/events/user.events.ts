import { DomainEvent } from '../../shared/domain/base/domain-event.base';

export class UserCreatedEvent extends DomainEvent<{
  userId: string;
  email: string | null;
  phoneNumber: string | null;
  name: string | null;
  role: string;
  country: string;
}> {
  readonly eventName = 'UserCreated';
  constructor(payload: { userId: string; email: string | null; phoneNumber: string | null; name: string | null; role: string; country: string }) {
    super(payload.userId, payload);
  }
}

export class UserDeactivatedEvent extends DomainEvent<{
  userId: string;
  reason: string;
}> {
  readonly eventName = 'UserDeactivatedEvent';
  constructor(payload: { userId: string; reason: string }) {
    super(payload.userId, payload);
  }
}

export class UserReactivatedEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'UserReactivated';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}

export class UserProfileUpdatedEvent extends DomainEvent<{
  userId: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}> {
  readonly eventName = 'UserProfileUpdated';
  constructor(payload: { userId: string; firstName: string; lastName: string; phoneNumber: string }) {
    super(payload.userId, payload);
  }
}

export class AccountLockedEvent extends DomainEvent<{
  userId: string;
  lockedUntil: Date;
}> {
  readonly eventName = 'AccountLocked';
  constructor(payload: { userId: string; lockedUntil: Date }) {
    super(payload.userId, payload);
  }
}

export class UserUnlockedByAdminEvent extends DomainEvent<{
  userId: string;
  adminId?: string;
}> {
  readonly eventName = 'UserUnlockedByAdmin';
  constructor(payload: { userId: string; adminId?: string }) {
    super(payload.userId, payload);
  }
}

export class UserEmailVerifiedEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'EmailVerified';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}

export class UserPhoneVerifiedEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'PhoneVerified';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}

export class UserPasswordChangedEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'UserPasswordChanged';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}

export class PasswordResetCompletedEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'PasswordResetCompleted';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}

export class UserForceLoggedOutEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'UserForceLoggedOutByAdmin';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}

export class UserDeviceRegisteredEvent extends DomainEvent<{
  userId: string;
  deviceToken: string;
  platform: string;
}> {
  readonly eventName = 'UserDeviceRegistered';
  constructor(payload: { userId: string; deviceToken: string; platform: string }) {
    super(payload.userId, payload);
  }
}

export class UserDeviceDeactivatedEvent extends DomainEvent<{
  userId: string;
  deviceToken: string;
}> {
  readonly eventName = 'UserDeviceDeactivated';
  constructor(payload: { userId: string; deviceToken: string }) {
    super(payload.userId, payload);
  }
}

export class RoleChangedEvent extends DomainEvent<{
  userId: string;
  oldRole: string;
  newRole: string;
}> {
  readonly eventName = 'RoleChangedEvent';
  constructor(payload: { userId: string; oldRole: string; newRole: string }) {
    super(payload.userId, payload);
  }
}

export class UserActivatedEvent extends DomainEvent<{
  userId: string;
}> {
  readonly eventName = 'UserActivatedEvent';
  constructor(payload: { userId: string }) {
    super(payload.userId, payload);
  }
}
