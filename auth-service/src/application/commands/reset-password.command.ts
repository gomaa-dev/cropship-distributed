export interface ResetPasswordCommand {
  readonly token?: string;
  readonly phoneNumber?: string;
  readonly code?: string;
  readonly newPassword: string;
}

