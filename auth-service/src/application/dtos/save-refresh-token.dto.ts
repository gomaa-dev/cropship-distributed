export class SaveRefreshTokenDto {
  userId: string;
  refreshToken: string;
  tokenFamily: string;
  browserInfo?: string;
  ipAddress?: string;
}
