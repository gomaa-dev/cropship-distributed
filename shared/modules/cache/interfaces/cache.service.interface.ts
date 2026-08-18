/**
 * Cache Service Interface
 * Provides abstraction for caching operations
 * Uses string values to match Redis JSON storage pattern
 */
export abstract class ICacheService {
  /**
   * Get value from cache
   */
  abstract get(key: string): Promise<string | null>;

  /**
   * Set value in cache with optional TTL
   */
  abstract set(key: string, value: string, ttl?: number): Promise<void>;

  /**
   * Set value in cache with TTL in seconds
   */
  abstract setex(key: string, ttl: number, value: string): Promise<void>;

  /**
   * Delete key from cache
   */
  abstract delete(key: string): Promise<void>;

  /**
   * Delete all keys matching a pattern
   */
  abstract deletePattern(pattern: string): Promise<number>;
}
