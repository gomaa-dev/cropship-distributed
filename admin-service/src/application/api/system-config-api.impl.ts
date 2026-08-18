import { Injectable } from '@nestjs/common';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { ISystemConfigApi, ResolvedConfigValueDto } from '@shared/api/system-config-api.interface';
import { ISystemConfigRepository } from '../../domain/contracts/system-config.repository.interface';
import { SystemConfigKey } from '../../domain/types/system-config.types';
import { ConfigNotFoundException, ConfigTypeMismatchException } from '../../domain/exceptions/system-config.exceptions';
import { SystemConfigCacheService } from '../../infra/cache/system-config-cache.service';

@Injectable()
export class SystemConfigApiImpl implements ISystemConfigApi {
  constructor(
    private readonly systemConfigRepository: ISystemConfigRepository,
    private readonly cacheService: SystemConfigCacheService,
  ) {}

  async resolve(key: string, country: UserCountry | null): Promise<ResolvedConfigValueDto> {
    const cached = await this.cacheService.get(key, country);
    if (cached) {
      return cached;
    }

    const keyVo = SystemConfigKey.fromString(key);
    const activeConfigs = await this.systemConfigRepository.findActiveByKey(keyVo);

    if (activeConfigs.length === 0) {
      throw new ConfigNotFoundException(key, country);
    }

    let resolved = activeConfigs.find((c) => c.country === country && country !== null);
    let isGlobalFallback = false;

    if (!resolved) {
      resolved = activeConfigs.find((c) => c.country === null);
      isGlobalFallback = true;
    }

    if (!resolved) {
      throw new ConfigNotFoundException(key, country);
    }

    const resolvedDto: ResolvedConfigValueDto = {
      key: resolved.key.toString(),
      country: resolved.country,
      valueType: resolved.valueType,
      valueAmountCents: resolved.valueAmountCents !== null ? resolved.valueAmountCents.toString() : null,
      valueInt: resolved.valueInt,
      valueBoolean: resolved.valueBoolean,
      valueJson: resolved.valueJson,
      isGlobalFallback,
    };

    await this.cacheService.set(key, country, resolvedDto);

    return resolvedDto;
  }

  async resolveAmountCents(key: string, country: UserCountry | null): Promise<bigint> {
    const resolved = await this.resolve(key, country);
    if (resolved.valueType !== SystemConfigValueType.AMOUNT_CENTS) {
      throw new ConfigTypeMismatchException(key, SystemConfigValueType.AMOUNT_CENTS, resolved.valueType);
    }
    return BigInt(resolved.valueAmountCents!);
  }

  async resolveInt(key: string, country: UserCountry | null): Promise<number> {
    const resolved = await this.resolve(key, country);
    if (resolved.valueType !== SystemConfigValueType.INTEGER) {
      throw new ConfigTypeMismatchException(key, SystemConfigValueType.INTEGER, resolved.valueType);
    }
    return resolved.valueInt!;
  }

  async resolveBoolean(key: string, country: UserCountry | null): Promise<boolean> {
    const resolved = await this.resolve(key, country);
    if (resolved.valueType !== SystemConfigValueType.BOOLEAN) {
      throw new ConfigTypeMismatchException(key, SystemConfigValueType.BOOLEAN, resolved.valueType);
    }
    return resolved.valueBoolean!;
  }
}

