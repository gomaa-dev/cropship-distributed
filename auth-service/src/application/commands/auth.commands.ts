export class LoginCommand {
  constructor(
    public readonly email: string,
    public readonly password?: string,
    public readonly ipAddress?: string,
    public readonly userAgent?: string
  ) {}
}

export class AdminLoginCommand {
  constructor(
    public readonly username: string,
    public readonly password?: string,
    public readonly ipAddress?: string,
    public readonly userAgent?: string
  ) {}
}

export class LogoutCommand {
  constructor(
    public readonly refreshToken: string,
    public readonly userId?: string
  ) {}
}

export class LogoutAllSessionsCommand {
  constructor(
    public readonly userId: string
  ) {}
}

export class RefreshTokenCommand {
  constructor(
    public readonly refreshToken: string,
    public readonly ipAddress?: string,
    public readonly userAgent?: string
  ) {}
}

export class ChangePasswordCommand {
  constructor(
    public readonly userId: string,
    public readonly currentPassword?: string,
    public readonly newPassword?: string
  ) {}
}

export class ForgotPasswordCommand {
  constructor(
    public readonly email: string
  ) {}
}

export class ResetPasswordCommand {
  constructor(
    public readonly token: string,
    public readonly newPassword?: string
  ) {}
}

export class SocialLoginCommand {
  constructor(
    public readonly provider: 'GOOGLE' | 'FACEBOOK' | 'APPLE',
    public readonly token: string,
    public readonly email?: string,
    public readonly ipAddress?: string,
    public readonly userAgent?: string
  ) {}
}

export class LinkSocialProviderCommand {
  constructor(
    public readonly userId: string,
    public readonly provider: 'GOOGLE' | 'FACEBOOK' | 'APPLE',
    public readonly providerUserId: string,
    public readonly email?: string
  ) {}
}

export class UnlinkSocialProviderCommand {
  constructor(
    public readonly userId: string,
    public readonly provider: 'GOOGLE' | 'FACEBOOK' | 'APPLE'
  ) {}
}

export class PhoneRegisterCommand {
  constructor(
    public readonly phone: string,
    public readonly code?: string,
    public readonly ipAddress?: string,
    public readonly userAgent?: string
  ) {}
}

export class InitiatePhoneUpdateCommand {
  constructor(
    public readonly userId: string,
    public readonly newPhone: string
  ) {}
}

export class CompletePhoneUpdateCommand {
  constructor(
    public readonly userId: string,
    public readonly code: string
  ) {}
}

export class FirebaseVerifyTokenCommand {
  constructor(
    public readonly idToken: string,
    public readonly ipAddress?: string,
    public readonly userAgent?: string
  ) {}
}
