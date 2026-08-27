import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';
import { ConfigService } from '@nestjs/config';
import { REDIS_CLIENT } from '@shared/modules/cache/constants/cache.constants';

@Injectable()
export class PopularSearchesCacheService {
  private readonly cacheKey = 'search:popular';
  private readonly ttl: number;

  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    configService: ConfigService,
  ) {
    this.ttl = configService.get<number>('SEARCH_AUTOCOMPLETE_CACHE_TTL_S', 3600);
  }

  async getPopularSearches(): Promise<{ term: string }[] | null> {
    const data = await this.redis.get(this.cacheKey);
    if (!data) return null;
    return JSON.parse(data);
  }

  async setPopularSearches(searches: { term: string }[]): Promise<void> {
    await this.redis.set(this.cacheKey, JSON.stringify(searches), 'EX', this.ttl);
  }
}

