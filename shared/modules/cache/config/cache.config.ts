/**
 * Cache configuration for Prisma Redis caching
 */

export interface CacheConfig {
  /** Default TTL in seconds for cached entries */
  defaultTTL: number;

  /** Model-specific TTL overrides */
  modelTTL: Partial<Record<string, number>>;

  /** Models to exclude from caching */
  excludedModels: string[];

  /** Maximum size in bytes for a single cached value (default 1MB) */
  maxCacheSizeBytes?: number;
}

export const cacheConfig: CacheConfig = {
  // Default cache duration: 5 minutes
  defaultTTL: 300,

  // Model-specific TTL configurations
  modelTTL: {
    User: 600, // 10 minutes - users change infrequently
    Post: 300, // 5 minutes - default
    Comment: 180, // 3 minutes - comments change more frequently
    Session: 60, // 1 minute - sessions are short-lived
    Settings: 3600, // 1 hour - settings rarely change
    Product: 900, // 15 minutes
    Category: 1800, // 30 minutes - categories are fairly static
  },

  // Models that should never be cached
  // Good candidates: audit logs, sessions, real-time data, OTPs
  excludedModels: [
    'AuditLog',
    'LoginAttempt',
    'PasswordReset',
    'EmailVerification',
    'RefreshToken',
  ],

  // Maximum size for cached values (1MB default)
  // Prevents Redis memory issues with large result sets
  maxCacheSizeBytes: 1024 * 1024,
};

/**
 * Helper to get TTL for a specific model
 * @deprecated Use CacheExtensionService.getTTL instead
 */
export function getModelTTL(model: string): number {
  return cacheConfig.modelTTL[model] ?? cacheConfig.defaultTTL;
}

/**
 * Helper to check if model should be cached
 * @deprecated Use CacheExtensionService logic instead
 */
export function shouldCacheModel(model: string): boolean {
  return !cacheConfig.excludedModels.includes(model);
}
