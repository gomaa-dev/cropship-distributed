export interface AdminLoginCommand {
  readonly phoneNumber: string;
  readonly password: string;
  readonly tokenFamily: string | null;
  readonly browserInfo?: string;
  readonly ipAddress?: string;
}
