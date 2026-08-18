import { DomainException } from '@shared/domain/base/domain-exception.base';

export class AuthDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class VerificationCodeNotSentException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.verification_code_not_sent', metadata);
  }
}

export class UserNotFoundException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.user_not_found', metadata);
  }
}

export class UserAlreadyLoggedOutException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.user_already_logged_out', metadata);
  }
}

export class TokenReuseDetectedException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.token_reuse_detected', metadata);
  }
}

export class PasswordReuseException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.password_reuse', metadata);
  }
}

export class IdentifierNotRegisteredException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.identifier_not_registered', metadata);
  }
}

export class IdentifierAlreadyVerifiedException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.identifier_already_verified', metadata);
  }
}

export class InvalidUserIdException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_user_id', metadata);
  }
}

export class InvalidTokenException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_token', metadata);
  }
}

export class InvalidPhoneNumberException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_phone_number', metadata);
  }
}

export class PhoneNumberAlreadyTakenException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.phone_number_already_taken', metadata);
  }
}

export class InvalidPhoneOrPasswordException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_phone_or_password', metadata);
  }
}

export class InvalidCurrentPasswordException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_current_password', metadata);
  }
}

export class InvalidCodeException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_code', metadata);
  }
}

export class MissingIdentifierException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.missing_identifier', metadata);
  }
}

export class InvalidVerificationAttemptException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_verification_attempt', metadata);
  }
}

export class InvalidUserTokenStateException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_user_token_state', metadata);
  }
}

export class InvalidFirebaseTokenException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.invalid_firebase_token', metadata);
  }
}

export class FirebaseServiceUnavailableException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.firebase_service_unavailable', metadata);
  }
}

export class SocialProviderAlreadyLinkedException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.social_provider_already_linked', metadata);
  }
}

export class SocialProviderNotLinkedException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.social_provider_not_linked', metadata);
  }
}

export class CannotUnlinkLastLoginMethodException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.cannot_unlink_last_login_method', metadata);
  }
}

export class SocialProviderEmailRequiredException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.social_provider_email_required', metadata);
  }
}

export class SocialProviderConflictException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.social_provider_conflict', metadata);
  }
}

export class SocialLoginAccountDeactivatedException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.social_login_account_deactivated', metadata);
  }
}

export class PasswordNotSetException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.password_not_set', metadata);
  }
}

export class AdminInactiveException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.admin_inactive', metadata);
  }
}

export class TooManyOtpRequestsException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.too_many_otp_requests', metadata);
  }
}

export class PhoneLockedOutException extends AuthDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.auth.phone_locked_out', metadata);
  }
}





export class AccountLockedException extends Error {
  constructor(payload: any) {
    super('Account locked');
  }
}
