import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

import { CacheExtensionService } from '../cache/services/cache-extension.service';
import { extendPrismaClient } from './prisma.extension';

/**
 * PrismaService with caching extensions
 *
 * This service extends the base PrismaClient with:
 * 1. Custom Prisma extensions (via extendPrismaClient)
 * 2. Redis caching layer (via CacheExtensionService)
 *
 * The Proxy pattern is used to seamlessly integrate extended functionality
 * while maintaining type compatibility with PrismaClient.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly _extendedClient: any;

  constructor(private readonly cacheExtension: CacheExtensionService) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL!,
      max: process.env.DATABASE_POOL_SIZE ? parseInt(process.env.DATABASE_POOL_SIZE, 10) : 20,
      idleTimeoutMillis: 60000, // Close idle connections after 60 seconds
      connectionTimeoutMillis: 10000, // Allow up to 10 seconds for pool connection acquisition
    });

    // Handle background idle client connection drops gracefully without throwing unhandled exceptions
    pool.on('error', (err) => {
      console.warn('[PrismaPg Pool] Unexpected idle client connection error:', err.message);
    });

    const adapter = new PrismaPg(pool);
    super({ adapter });

    // Create the extension chain
    // Note: We use 'as any' to bypass TypeScript's recursion limit
    // in DynamicClientExtensionThis type inference
    const base = this as any;

    this._extendedClient = base
      .$extends(extendPrismaClient(base))
      .$extends(this.cacheExtension.getPrismaExtension());

    // Return a Proxy that delegates all property access to the extended client
    // This allows the service to behave like a PrismaClient while using extensions
    return new Proxy(this, {
      get: (target, prop) => {
        // First try to get from extended client, fall back to base client
        return Reflect.get(target._extendedClient, prop) ?? Reflect.get(target, prop);
      },
    }) as unknown as PrismaService;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  /**
   * Get cache metrics for monitoring
   */
  getCacheMetrics() {
    return this.cacheExtension.getMetrics();
  }

  /**
   * Reset cache metrics
   */
  resetCacheMetrics() {
    return this.cacheExtension.resetMetrics();
  }

  /**
   * Clear cache for a specific model
   */
  async clearModelCache(model: string) {
    return this.cacheExtension.clearModelCache(model);
  }

  /**
   * Clear all Prisma cache
   */
  async clearAllCache() {
    return this.cacheExtension.clearAllCache();
  }
}
