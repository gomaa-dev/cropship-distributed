import { Injectable } from '@nestjs/common';
import { PrismaClient, UserCountry } from '@prisma/client';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IConfigRepository } from '../../../domain/contracts/config.repository.interface';
import { SystemConfig, SystemConfigProps } from '../../../domain/aggregates/system-config.aggregate';
import { SystemConfigKey } from '../../../domain/types/system-config.types';
import { SystemConfigPersistenceMapper, SystemConfigPersistenceProps } from '../mappers/system-config-persistence.mapper';
import { SystemConfigPersistenceStrategy } from '../mappers/system-config-persistence.strategy';
import { SystemConfigCacheService } from '../cache/system-config-cache.service';

@Injectable()
export class ConfigRepository
  extends BaseRepository<SystemConfig, SystemConfigProps, SystemConfigPersistenceProps, SystemConfigPersistenceStrategy>
  implements IConfigRepository
{
  constructor(
    prisma: PrismaService,
    strategy: SystemConfigPersistenceStrategy,
    private readonly cacheService: SystemConfigCacheService,
  ) {
    super(prisma, strategy, 'systemConfigEntity');
  }

  protected trackState(config: SystemConfig): void {
    const persistenceProps = SystemConfigPersistenceMapper.toPersistence(config);
    this.snapshots.set(config, persistenceProps);
  }

  protected override async getUpdateContext(id: string, tx: PrismaClient) {
    return [];
  }

  override async save(config: SystemConfig): Promise<void> {
    await super.save(config);
    await this.cacheService.invalidate(config.key.toString());
  }

  async findById(id: string): Promise<SystemConfig | null> {
    const raw = await this.prisma.systemConfigEntity.findUnique({
      where: { id },
    });

    if (!raw) return null;

    const config = SystemConfigPersistenceMapper.toDomain(raw);
    this.trackState(config);
    return config;
  }

  async findByKeyAndCountry(key: SystemConfigKey, country: UserCountry | null): Promise<SystemConfig | null> {
    const raw = await this.prisma.systemConfigEntity.findFirst({
      where: {
        key: key.toString(),
        country: country,
      },
    });

    if (!raw) return null;

    const config = SystemConfigPersistenceMapper.toDomain(raw);
    this.trackState(config);
    return config;
  }

  async findActiveByKey(key: SystemConfigKey): Promise<SystemConfig[]> {
    const raws = await this.prisma.systemConfigEntity.findMany({
      where: {
        key: key.toString(),
        isActive: true,
      },
    });

    return raws.map((raw) => {
      const config = SystemConfigPersistenceMapper.toDomain(raw);
      this.trackState(config);
      return config;
    });
  }
}
