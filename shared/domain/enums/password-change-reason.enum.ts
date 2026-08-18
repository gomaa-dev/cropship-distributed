export const PasswordChangeReason = {
  USER_INITIATED: 'user_initiated',
  PASSWORD_RESET: 'password_reset',
  ADMIN_INITIATED: 'admin_initiated',
} as const;

export type PasswordChangeReason = (typeof PasswordChangeReason)[keyof typeof PasswordChangeReason];
