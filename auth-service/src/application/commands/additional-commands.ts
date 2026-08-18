export interface SendEmailVerificationCommand {
  readonly email: string;
}

export interface SendSmsVerificationCommand {
  readonly phoneNumber: string;
}

export interface LogoutCommand {
  readonly refreshToken: string;
  readonly accessToken?: string;
}

export interface LogoutAllSessionsCommand {
  readonly userId: string;
  readonly revocationReason?: string;
}

export interface VerifyEmailByOtpCommand {
  readonly email: string;
  readonly code: string;
}
