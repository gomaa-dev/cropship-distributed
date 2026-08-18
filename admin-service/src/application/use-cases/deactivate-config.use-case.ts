import { Injectable } from '@nestjs/common';
import { ISystemConfigRepository } from '../../domain/contracts/system-config.repository.interface';
import { SystemConfig } from '../../domain/aggregates/system-config.aggregate';
import { ConfigNotFoundException } from '../../domain/exceptions/system-config.exceptions';

@Injectable()
export class DeactivateSystemConfigUseCase {
  constructor(private readonly systemConfigRepository: ISystemConfigRepository) {}

  async execute(id: string): Promise<SystemConfig> {
    const config = await this.systemConfigRepository.findById(id);
    if (!config) {
      throw new ConfigNotFoundException(id, null);
    }

    config.deactivate();

    await this.systemConfigRepository.save(config);
    return config;
  }
}


