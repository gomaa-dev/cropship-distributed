import { Inject, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type Redis from 'ioredis';
import stringify from 'json-stable-stringify';

import { cacheConfig } from '../config/cache.config';

export interface CacheMetrics {
  hits: number;
  misses: number;
  writeErrors: number;
  readErrors: number;
  invalidations: number;
}

@Injectable()
export class CacheExtensionService {
  private readonly metrics: CacheMetrics = {
    hits: 0,
    misses: 0,
    writeErrors: 0,
    readErrors: 0,
    invalidations: 0,
  };

  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  /**
   * Get cache metrics for monitoring
   */
  getMetrics(): Readonly<CacheMetrics> {
    return { ...this.metrics };
  }

  /**
   * Reset cache metrics
   */
  resetMetrics(): void {
    this.metrics.hits = 0;
    this.metrics.misses = 0;
    this.metrics.writeErrors = 0;
    this.metrics.readErrors = 0;
    this.metrics.invalidations = 0;
  }

  getPrismaExtension() {
    // We capture our tools (Redis, Events) before entering the Prisma "Engine Room"
    const redis = this.redis;
    const metrics = this.metrics;

    // We bind our helpers so they don't lose their way inside the extension context
    const buildCacheKey = this.buildCacheKey.bind(this);
    const getTTL = this.getTTL.bind(this);
    const shouldCache = this.shouldCache.bind(this);
    const invalidateCache = this.invalidateCache.bind(this);

    return Prisma.defineExtension({
      name: 'prisma-redis-cache',
      query: {
        $allModels: {
          async $allOperations({ model, operation, args, query }) {
            // 1. THE FILTER: Is this a model we care about?
            if (!model || cacheConfig.excludedModels.includes(model as any)) {
              return query(args);
            }

            const isRead =
              operation.startsWith('find') || operation === 'aggregate' || operation === 'count';

            // 2. THE CLEANER (Write Operation):
            if (!isRead) {
              try {
                await invalidateCache(model, operation, args);
              } catch (err) {
                metrics.writeErrors++;
                console.error('[Cache] Invalidation error:', err);
              }
              return query(args); // DB query runs outside Redis try-catch
            }

            // 3. THE LIBRARIAN (Read Operation):
            const key = buildCacheKey(model, operation, args);
            let cached: string | null = null;

            try {
              cached = await redis.get(key);
            } catch (err) {
              metrics.readErrors++;
              console.error('[Cache] Read error:', err);
            }

            if (cached) {
              metrics.hits++;
              const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

              try {
                return JSON.parse(cached, (_key, value) => {
                  if (typeof value === 'string' && value.startsWith('__bigint__')) {
                    return BigInt(value.slice(10));
                  }
                  if (typeof value === 'string' && ISO_DATE_REGEX.test(value)) {
                    return new Date(value);
                  }
                  return value;
                });
              } catch (err) {
                console.error('[Cache] Deserialization error:', err);
              }
            }

            // 4. THE LONG ROAD: DB Query (Unwrapped so DB errors bubble up naturally)
            metrics.misses++;
            const result = await query(args);

            // 5. THE RECORDING:
            if (shouldCache(result)) {
              try {
                await redis.set(
                  key,
                  JSON.stringify(result, (_key, value) =>
                    typeof value === 'bigint' ? `__bigint__${value}` : value,
                  ),
                  'EX',
                  getTTL(model),
                );
              } catch (err) {
                metrics.writeErrors++;
                console.error('[Cache] Write error:', err);
              }
            }

            return result;
          },
        },
      },
    });
  }

  /**
   * Build a stable cache key using deterministic JSON serialization
   */
  private buildCacheKey(model: string, operation: string, args: any): string {
    // Use json-stable-stringify for consistent key generation
    const stableArgs = stringify(args);
    return `prisma:${model}:${operation}:${stableArgs}`;
  }

  /**
   * Get TTL for a specific model
   */
  private getTTL(model: string): number {
    const modelTTL = cacheConfig.modelTTL as Record<string, number>;
    return modelTTL[model] || cacheConfig.defaultTTL;
  }

  /**
   * Determine if result should be cached
   */
  private shouldCache(result: any): boolean {
    if (result === null || result === undefined) return false;
    if (Array.isArray(result) && result.length === 0) return false;

    // Optional: Don't cache very large results (protect Redis memory)
    const serialized = JSON.stringify(result, (_, value) =>
      typeof value === 'bigint' ? value.toString() : value,
    );
    const maxCacheSize = cacheConfig.maxCacheSizeBytes || 1024 * 1024; // 1MB default
    if (serialized.length > maxCacheSize) {
      console.warn(`[Cache] Result too large to cache: ${serialized.length} bytes`);
      return false;
    }

    return true;
  }

  /**
   * Invalidate cache entries based on operation type
   */
  private async invalidateCache(model: string, operation: string, args: any): Promise<void> {
    try {
      let deletedCount = 0;

      // Granular invalidation for create operations
      if (operation === 'create') {
        deletedCount += await this.invalidatePattern(`prisma:${model}:findMany:*`);
        deletedCount += await this.invalidatePattern(`prisma:${model}:count:*`);
        deletedCount += await this.invalidatePattern(`prisma:${model}:aggregate:*`);
      }
      // Broad invalidation for update/delete operations
      else {
        deletedCount = await this.invalidatePattern(`prisma:${model}:*`);
      }

      this.metrics.invalidations += deletedCount;
    } catch (error) {
      console.error(`[Cache] Invalidation failed:`, error);
      // Re-throw to prevent writes if invalidation fails
      throw error;
    }
  }

  /**
   * Delete all keys matching a pattern
   */
  private async invalidatePattern(pattern: string): Promise<number> {
    const keys = await this.scanKeys(pattern);
    if (keys.length === 0) return 0;

    const pipeline = this.redis.pipeline();
    keys.forEach((key) => pipeline.del(key));
    await pipeline.exec();
    return keys.length;
  }

  /**
   * Scan Redis for keys matching pattern with proper error handling
   */
  private async scanKeys(pattern: string): Promise<string[]> {
    const keys: string[] = [];
    const stream = this.redis.scanStream({ match: pattern, count: 100 });

    return new Promise((resolve, reject) => {
      const cleanup = () => {
        if (typeof stream?.removeAllListeners === 'function') {
          stream.removeAllListeners('data');
          stream.removeAllListeners('end');
          stream.removeAllListeners('error');
        }
      };

      stream.on('data', (chunk: string[]) => {
        keys.push(...chunk);
      });

      stream.on('end', () => {
        cleanup();
        resolve(keys);
      });

      stream.on('error', (err) => {
        cleanup();
        reject(err);
      });
    });
  }

  /**
   * Manually clear all cache for a specific model
   */
  async clearModelCache(model: string): Promise<number> {
    return this.invalidatePattern(`prisma:${model}:*`);
  }

  /**
   * Clear all Prisma cache
   */
  async clearAllCache(): Promise<number> {
    return this.invalidatePattern('prisma:*');
  }

  /**
   * Manually invalidate a specific record pattern (e.g., 'user:sessions:*')
   */
  async invalidateRecord(prefix: string, identifier: string): Promise<number> {
    return this.invalidatePattern(`${prefix}:${identifier}*`);
  }

  /**
   * Build a stable cache key using deterministic JSON serialization
   */
}
