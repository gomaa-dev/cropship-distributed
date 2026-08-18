import { Injectable } from '@nestjs/common';
import { ISystemConfigRepository } from '../../domain/contracts/system-config.repository.interface';
import { SystemConfig } from '../../domain/aggregates/system-config.aggregate';
import { ConfigNotFoundException } from '../../domain/exceptions/system-config.exceptions';
import { UpdateConfigCommand } from '../commands/update-config.command';

@Injectable()
export class UpdateSystemConfigUseCase {
  constructor(private readonly systemConfigRepository: ISystemConfigRepository) {}

  async execute(command: UpdateConfigCommand): Promise<SystemConfig> {
    const config = await this.systemConfigRepository.findById(command.id as any);
    if (!config) {
      throw new ConfigNotFoundException(command.id, null);
    }

    config.updateValue({
      description: command.description,
      valueType: command.valueType,
      valueAmountCents: command.valueAmountCents,
      valueInt: command.valueInt,
      valueBoolean: command.valueBoolean,
      valueJson: command.valueJson,
      isActive: command.isActive,
    });

    await this.systemConfigRepository.save(config);
    return config;
  }
}



