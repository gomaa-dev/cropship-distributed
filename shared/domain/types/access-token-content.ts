export interface AccessTokenContent {
  userId: string;
  email?: string;
  role?: string;
  [key: string]: any;
}
