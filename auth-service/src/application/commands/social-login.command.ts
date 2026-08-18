export interface SocialLoginCommand {
  readonly idToken: string;
  readonly tokenFamily?: string;
  readonly browserInfo?: string;
  readonly ipAddress?: string;
}
