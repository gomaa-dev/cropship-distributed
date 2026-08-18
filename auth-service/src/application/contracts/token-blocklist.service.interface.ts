export abstract class ITokenBlocklistService {
  /**
   * Adds a JTI to the blocklist in Redis
   * @param jti JWT ID to block
   * @param ttl Time to live in seconds (remaining lifetime of the token)
   */
  abstract blockToken(jti: string, ttl: number): Promise<void>;

  /**
   * Checks if a JTI is present in the blocklist
   * @param jti JWT ID to check
   */
  abstract isBlocked(jti: string): Promise<boolean>;

  /**
   * Sets a timestamp after which tokens for a user are considered valid.
   * Tokens issued before this timestamp are rejected.
   * @param userId User ID
   * @param timestamp Valid since timestamp in seconds
   * @param ttl Time to live in seconds
   */
  abstract setUserValidSince(userId: string, timestamp: number, ttl: number): Promise<void>;

  /**
   * Gets the valid since timestamp for a user.
   * @param userId User ID
   */
  abstract getUserValidSince(userId: string): Promise<number | null>;
}

