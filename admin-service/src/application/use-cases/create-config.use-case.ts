import { Injectable } from '@nestjs/common';
import { ISystemConfigRepository } from '../../domain/contracts/system-config.repository.interface';
import { SystemConfig } from '../../domain/aggregates/system-config.aggregate';
import { SystemConfigKey } from '../../domain/types/system-config.types';
import { DuplicateConfigException } from '../../domain/exceptions/system-config.exceptions';
import { CreateConfigCommand } from '../commands/create-config.command';

@Injectable()
export class CreateSystemConfigUseCase {
  constructor(private readonly systemConfigRepository: ISystemConfigRepository) {}

  async execute(command: CreateConfigCommand): Promise<SystemConfig> {
    const keyVo = SystemConfigKey.create(command.key);
    const existing = await this.systemConfigRepository.findByKeyAndCountry(keyVo, command.country);
    if (existing) {
      throw new DuplicateConfigException(command.key, command.country);
    }

    const config = SystemConfig.create({
      key: command.key,
      country: command.country,
      description: command.description,
      valueType: command.valueType,
      valueAmountCents: command.valueAmountCents,
      valueInt: command.valueInt,
      valueBoolean: command.valueBoolean,
      valueJson: command.valueJson,
    });

    await this.systemConfigRepository.save(config);
    return config;
  }
}


