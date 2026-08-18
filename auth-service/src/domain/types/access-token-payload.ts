/** Decrypted Access JsonWebToken content */
export type AccessTokenPayload = {
  /** Token subject, user ID used
   * @example "d6c24523-12df-4f33-9fd6-44dd5c499084"
   */
  userId: string;

  /** User role
   * @example "user"
   */
  userRole: string;

  /** Admin ID (optional, only for admins) */
  adminId?: string;

  /** Permission scopes (optional, only for admins) */
  scopes?: string[];

  /** JWT ID for revocation (optional) */
  jti?: string;
};
