import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IConfigRepository } from '../../domain/contracts/config.repository.interface';
import { CONFIG_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { SystemConfig } from '../../domain/aggregates/system-config.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateConfigUseCase {
  constructor(
    @Inject(CONFIG_REPO_TOKEN) private readonly configRepo: IConfigRepository,
  ) {}

  async execute(dto: { key: string; country?: string; description?: string; valueType?: string; valueJson?: any }) {
    const config = SystemConfig.create({
      id: uuidv4(),
      key: dto.key,
      country: dto.country || 'EG',
      description: dto.description || '',
      valueType: dto.valueType || 'JSON',
      valueJson: dto.valueJson || {},
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await this.configRepo.save(config);
    return config;
  }
}

@Injectable()
export class UpdateConfigUseCase {
  constructor(
    @Inject(CONFIG_REPO_TOKEN) private readonly configRepo: IConfigRepository,
  ) {}

  async execute(dto: { key: string; valueJson?: any; description?: string }) {
    const config = await this.configRepo.findByKeyAndCountry(dto.key as any, null);
    if (!config) throw new NotFoundException('Config not found');
    if (dto.valueJson !== undefined) config.valueJson = dto.valueJson;
    if (dto.description !== undefined) (config as any).description = dto.description;
    (config as any).updatedAt = new Date();
    await this.configRepo.save(config);
    return config;
  }
}

@Injectable()
export class DeactivateConfigUseCase {
  constructor(
    @Inject(CONFIG_REPO_TOKEN) private readonly configRepo: IConfigRepository,
  ) {}

  async execute(key: string) {
    const config = await this.configRepo.findByKeyAndCountry(key as any, null);
    if (!config) throw new NotFoundException('Config not found');
    config.isActive = false;
    (config as any).updatedAt = new Date();
    await this.configRepo.save(config);
    return config;
  }
}



