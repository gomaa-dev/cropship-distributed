export interface RefreshTokenCommand {
  readonly refreshToken: string;
  readonly browserInfo?: string;
  readonly ipAddress?: string;
}
