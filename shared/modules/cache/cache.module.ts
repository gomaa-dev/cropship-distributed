/* eslint-disable @typescript-eslint/require-await */
import { Global, Module, OnModuleDestroy, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ModuleRef } from '@nestjs/core';
import Redis from 'ioredis';

import { BULL_REDIS_OPTIONS_TOKEN, REDIS_CLIENT } from './constants/cache.constants';
import { QueueIdempotencyGuard } from './guards/queue-idempotency.guard';
import { ICacheService } from './interfaces/cache.service.interface';
import { CacheExtensionService } from './services/cache-extension.service';
import { CacheService } from './services/cache.service';

/**
 * THE STORY: The CacheModule is the "Logistics Center" of your app.
 * It manages how we store temporary data, how we prevent duplicate orders (Idempotency),
 * and how we handle failures without crashing the storefront.
 */

// We check the "Master Switch" from the environment variables.
const CACHE_ENABLED = process.env['ENABLE_CACHE'] !== 'false';

/**
 * THE PROTECTOR: QueueIdempotencyGuard
 * This ensures that a single click on "Pay Now" doesn't charge the user twice.
 */
const queueIdempotencyGuardProvider: Provider = {
  provide: QueueIdempotencyGuard,
  useFactory: (redis: Redis) => {
    // STAFF ADVICE: If Redis is "Fake" (No-Op), our shield is down.
    // We log a critical warning because duplicate requests are a business risk.
    if (!CACHE_ENABLED) {
      console.warn(
        '[Security] IdempotencyGuard is running with a No-Op Redis. Duplicate requests will NOT be blocked!',
      );
    }
    return new QueueIdempotencyGuard(redis);
  },
  inject: [REDIS_CLIENT],
};

/**
 * THE COORDINATES: Bull Redis Options
 * This provides the "Address" of our Redis server to our background job queues (Bull).
 */
const getRedisConnectionOptions = (configService: ConfigService) => {
  const redisUrl = configService.get<string>('REDIS_URL')?.trim();
  let options: any = {};

  if (redisUrl) {
    try {
      const parsed = new URL(redisUrl);
      options = {
        host: parsed.hostname?.trim(),
        port: parseInt(parsed.port || '6379', 10),
        username: decodeURIComponent(parsed.username || '') || undefined,
        password: decodeURIComponent(parsed.password || '') || undefined,
      };
    } catch (e) {
      console.warn('[Redis] Failed to parse REDIS_URL, falling back to individual fields:', e);
    }
  }

  if (!options.host) {
    options = {
      host: configService.get<string>('REDIS_HOST', 'localhost')?.trim(),
      port: configService.get<number>('REDIS_PORT', 6379),
      username: configService.get<string>('REDIS_USERNAME')?.trim() || undefined,
      password: configService.get<string>('REDIS_PASSWORD')?.trim() || undefined,
    };
  }

  return options;
};

const redisOptionsProvider: Provider = {
  provide: BULL_REDIS_OPTIONS_TOKEN,
  useFactory: (configService: ConfigService) => {
    const opts = getRedisConnectionOptions(configService);
    return {
      ...opts,
      maxRetriesPerRequest: null, // Required for BullMQ
      retryStrategy: (times: number) => Math.min(times * 50, 2000),
    };
  },
  inject: [ConfigService],
};

/**
 * THE ENGINE: Redis Client Provider
 * The most complex part. It attempts to build a real connection,
 * but if the world is ending, it provides a "No-Op" stunt double instead.
 */
const redisClientProvider: Provider = {
  provide: REDIS_CLIENT,
  useFactory: async (configService: ConfigService) => {
    // If the switch is OFF, we don't even try to connect.
    if (!CACHE_ENABLED) {
      console.log('[Redis] Cache disabled - using no-op client');
      return createNoOpRedis();
    }

    try {
      const opts = getRedisConnectionOptions(configService);
      console.log(`[Redis] Connecting... host=${opts.host}, port=${opts.port}, password length=${opts.password?.length || 0}`);
      
      const redis = new Redis({
        ...opts,
        lazyConnect: true,
        maxRetriesPerRequest: null,
        retryStrategy: (times: number) => Math.min(times * 100, 3000),
      });

      await redis.connect();
      console.log('[Redis] Connected successfully');

      // If Redis has a hiccup while running, we log it but don't crash.
      redis.on('error', (err) => {
        console.warn('[Redis] Runtime error:', err?.message ?? err);
      });

      return redis;
    } catch (error: any) {
      // THE FALLBACK: If the server is down at start, we swap in the stunt double.
      console.warn('[Redis] Failed to connect, using no-op client:', error?.message ?? error);
      return createNoOpRedis();
    }
  },
  inject: [ConfigService],
};

@Global()
@Module({
  providers: [
    redisClientProvider,
    redisOptionsProvider,
    queueIdempotencyGuardProvider,
    CacheService,
    CacheExtensionService,
    {
      provide: ICacheService,
      useClass: CacheService,
    },
    {
      provide: 'CACHE_ENABLED',
      useValue: CACHE_ENABLED,
    },
  ],
  exports: [
    REDIS_CLIENT,
    BULL_REDIS_OPTIONS_TOKEN,
    QueueIdempotencyGuard,
    ICacheService,
    CacheService,
    CacheExtensionService,
    'CACHE_ENABLED',
  ],
})
export class CacheModule implements OnModuleDestroy {
  constructor(private readonly moduleRef: ModuleRef) {}

  /**
   * THE FAREWELL: Graceful Shutdown
   * When the application stops, we politely tell Redis we are leaving
   * so it can clean up the connection.
   */
  async onModuleDestroy() {
    if (!CACHE_ENABLED) return;

    try {
      const redis = this.moduleRef.get<Redis>(REDIS_CLIENT, { strict: false });
      if (redis && typeof redis.quit === 'function') {
        await redis.quit();
        console.log('[Redis] Connection closed gracefully');
      }
    } catch (e) {
      // If Redis was already disconnected, we ignore the error and leave quietly.
    }
  }
}
function createNoOpRedis() {
  // A minimal no-op Redis-like client to avoid crashes when Redis is unavailable/disabled
  const pipeline: any = {
    get: () => pipeline,
    set: () => pipeline,
    del: () => pipeline,
    incr: () => pipeline,
    expire: () => pipeline,
    zadd: () => pipeline,
    zremrangebyscore: () => pipeline,
    exec: async () => [],
  };

  const noOp = {
    // Basic KV
    get: async () => null,
    set: async () => 'OK',
    setex: async () => 'OK',
    del: async () => 0,
    exists: async () => 0,
    expire: async () => 0,
    ttl: async () => -2,
    keys: async () => [],
    mget: async () => [],
    incr: async () => 0,
    decr: async () => 0,

    // Sorted sets (used by metrics rate limiting)
    zadd: async () => 0,
    zremrangebyscore: async () => 0,
    zcount: async () => 0,

    // Scripting and scanning (used by circuit breaker and metrics)
    eval: async () =>
      JSON.stringify({
        state: 'closed',
        failures: 0,
        lastFailureTime: 0,
        lastStateChange: Date.now(),
      }),
    evalsha: async () => null,
    scan: async () => ['0', []] as [string, string[]],
    scanStream: () => {
      // Define specific function types for each event
      type ScanDataHandler = (keys: string[]) => void;
      type ScanEndHandler = () => void;
      type ScanErrorHandler = (err: Error) => void;

      // Return a minimal event emitter-like interface
      const handlers: {
        data: ScanDataHandler[];
        end: ScanEndHandler[];
        error: ScanErrorHandler[];
      } = { data: [], end: [], error: [] };

      const api: any = {};

      function on(event: 'data', cb: ScanDataHandler): typeof api;
      function on(event: 'end', cb: ScanEndHandler): typeof api;
      function on(event: 'error', cb: ScanErrorHandler): typeof api;
      function on(
        event: 'data' | 'end' | 'error',
        cb: ScanDataHandler | ScanEndHandler | ScanErrorHandler,
      ): typeof api {
        if (event === 'data') handlers.data.push(cb as ScanDataHandler);
        else if (event === 'end') handlers.end.push(cb as ScanEndHandler);
        else handlers.error.push(cb as ScanErrorHandler);
        return api;
      }

      api.on = on;
      api.removeAllListeners = (event?: string) => {
        if (!event) {
          handlers.data = [];
          handlers.end = [];
          handlers.error = [];
        } else if (event === 'data') handlers.data = [];
        else if (event === 'end') handlers.end = [];
        else if (event === 'error') handlers.error = [];
        return api;
      };
      // Emit end on next tick with no data
      void Promise.resolve().then(() => {
        handlers.end.forEach((cb) => cb());
      });
      return api as {
        on(event: 'data', cb: ScanDataHandler): typeof api;
        on(event: 'end', cb: ScanEndHandler): typeof api;
        on(event: 'error', cb: ScanErrorHandler): typeof api;
        removeAllListeners(event?: string): typeof api;
      };
    },

    // Pipelining
    pipeline: () => pipeline,

    // Events and lifecycle
    on: () => undefined,
    quit: async () => 'OK',
    disconnect: async () => undefined,
  } as any;

  return noOp;
}
