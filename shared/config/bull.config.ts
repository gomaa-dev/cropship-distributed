import { CacheModule } from '../modules/cache/cache.module';
import { BULL_REDIS_OPTIONS_TOKEN } from '../modules/cache/constants/cache.constants';
import type { RedisOptions } from 'ioredis';

export const bullConfig = {
  imports: [CacheModule],
  // Inject the exported provider using the constant/string token
  inject: [BULL_REDIS_OPTIONS_TOKEN],
  // The useFactory argument (redisConnectionOptions) receives the injected value
  useFactory: (redisConnectionOptions: RedisOptions) => ({
    // Pass the options object as the 'connection' property for BullMQ
    connection: redisConnectionOptions,
    defaultJobOptions: {
      removeOnComplete: 100,
      removeOnFail: 500,
    },
  }),
};

