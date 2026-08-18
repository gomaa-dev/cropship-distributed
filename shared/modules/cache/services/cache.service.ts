import { Inject, Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';


import { REDIS_CLIENT } from '../constants/cache.constants';
import { ICacheService } from '../interfaces/cache.service.interface';

/**
 * Redis Cache Service Implementation
 * * DESIGN PHILOSOPHY:
 * This service treats Redis as an OPTIONAL optimization.
 * If Redis fails, we log the parsed error for SRE/DevOps but return 'null' or 'void'.
 * This allows the calling service (like Prisma) to gracefully fall back to the DB.
 */
@Injectable()
export class CacheService implements ICacheService {
  private readonly logger = new Logger(CacheService.name);

  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  /**
   * Retrieve a value from cache
   * Returns null on cache miss OR cache failure to trigger DB fallback
   */
  async get(key: string): Promise<string | null> {
    try {
      return await this.redis.get(key);
    } catch (error) {
      this.logger.error(
        {
          key,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Cache Failure: GET ${key} aborted`,
      );

      // SILENT FALLBACK: Returning null tells the app to go to the Database
      return null;
    }
  }

  /**
   * Set a value in cache with optional TTL
   */
  async set(key: string, value: string, ttl?: number): Promise<void> {
    try {
      if (ttl) {
        await this.redis.setex(key, ttl, value);
      } else {
        await this.redis.set(key, value);
      }
    } catch (error) {
      this.logger.warn(
        {
          key,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Cache Failure: SET ${key} failed`,
      );
      // No throw: the app will just fetch from DB next time
    }
  }

  /**
   * Set a value with a mandatory TTL
   */
  async setex(key: string, ttl: number, value: string): Promise<void> {
    try {
      await this.redis.setex(key, ttl, value);
    } catch (error) {
      this.logger.warn(
        {
          key,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Cache Failure: SETEX ${key} failed`,
      );
    }
  }

  /**
   * Remove a specific key from cache
   */
  async delete(key: string): Promise<void> {
    try {
      await this.redis.del(key);
    } catch (error) {
      this.logger.error(
        {
          key,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Cache Failure: DELETE ${key} failed`,
      );
      // No throw: invalidation failure is logged, but we don't crash the request
    }
  }

  /**
   * Delete all keys matching a pattern
   */
  async deletePattern(pattern: string): Promise<number> {
    try {
      const keys = await this.scanKeys(pattern);
      if (keys.length === 0) return 0;

      const pipeline = this.redis.pipeline();
      keys.forEach((key) => pipeline.del(key));
      await pipeline.exec();
      return keys.length;
    } catch (error) {
      this.logger.error(
        {
          pattern,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Cache Failure: DELETE_PATTERN ${pattern} failed`,
      );
      return 0;
    }
  }

  /**
   * Scan Redis for keys matching pattern
   */
  private async scanKeys(pattern: string): Promise<string[]> {
    const keys: string[] = [];
    const stream = this.redis.scanStream({ match: pattern, count: 100 });

    return new Promise((resolve, reject) => {
      const cleanup = () => {
        stream.removeAllListeners('data');
        stream.removeAllListeners('end');
        stream.removeAllListeners('error');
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
}
