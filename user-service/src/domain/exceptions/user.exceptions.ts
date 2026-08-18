import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class UserDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class UserInvariantViolationError extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.invariant_violation', metadata);
  }
}

export class PhoneNumberRequiredException extends UserDomainException {
  constructor(role: string) {
    super('errors.user.phone_number_required', { role });
  }
}

export class UserPermissionDeniedError extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.permission_denied', metadata);
  }
}

export class WeakPasswordException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.weak_password', metadata);
  }
}

export class UserNotFoundException extends UserDomainException {
  constructor(userId: string) {
    super('errors.user.user_not_found', { userId });
  }
}

export class UserStatusChangeFailedException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.status_change_failed', metadata);
  }
}

export class UserConcurrencyException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.concurrency', metadata);
  }
}

export class UserAlreadyExistsException extends UserDomainException {
  constructor(email: string) {
    super('errors.user.user_already_exists', { email });
  }
}

export class UserDeviceAlreadyRegisteredException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.device_already_registered', metadata);
  }
}

export class InvalidEmailException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.invalid_email', metadata);
  }
}

export class EmailAlreadyExistsException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.email_already_exists', metadata);
  }
}

export class CannotModifyOwnRoleException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.cannot_modify_own_role', metadata);
  }
}

export class AdminSelfActionProhibitedException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.admin_self_action_prohibited', metadata);
  }
}

export class PhoneUpdateRestrictedException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.phone_update_restricted', metadata);
  }
}

export class InvalidPasswordChangeReasonException extends UserDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.user.invalid_password_change_reason', metadata);
  }
}

export class AccountLockedException extends UserDomainException {
  constructor(metadata: { lockedUntil: string; remainingMs: number }) {
    super('errors.user.account_locked', metadata);
  }
}

export class UserNotLockedException extends UserDomainException {
  constructor(userId: string) {
    super('errors.user.user_not_locked', { userId });
  }
}

