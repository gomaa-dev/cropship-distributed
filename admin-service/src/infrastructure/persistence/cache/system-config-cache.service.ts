import { Injectable } from '@nestjs/common';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';
import { ResolvedConfigValueDto } from '../../../shared/api/system-config-api.interface';
import { UserCountry } from '@shared/domain/enums';

@Injectable()
export class SystemConfigCacheService {
  private readonly ttl = 300; // 5 minutes in seconds

  constructor(private readonly cacheService: ICacheService) {}

  private getCacheKey(key: string, country: string | null): string {
    return `sys-config:${key}:${country ?? 'global'}`;
  }

  async get(key: string, country: UserCountry | null): Promise<ResolvedConfigValueDto | null> {
    try {
      const cached = await this.cacheService.get(this.getCacheKey(key, country));
      if (!cached) return null;
      return JSON.parse(cached) as ResolvedConfigValueDto;
    } catch {
      return null;
    }
  }

  async set(key: string, country: UserCountry | null, dto: ResolvedConfigValueDto): Promise<void> {
    try {
      await this.cacheService.set(this.getCacheKey(key, country), JSON.stringify(dto), this.ttl);
    } catch {
      // Fail-silent
    }
  }

  async invalidate(key: string): Promise<void> {
    try {
      await Promise.all([
        this.cacheService.delete(this.getCacheKey(key, null)),
        this.cacheService.delete(this.getCacheKey(key, UserCountry.EG)),
        this.cacheService.delete(this.getCacheKey(key, UserCountry.SA)),
      ]);
    } catch {
      // Fail-silent
    }
  }
}
