import { SystemConfig } from '../../domain/aggregates/system-config.aggregate';
import { ConfigEntryResponseDto } from '../../application/dtos/responses/config-entry.response.dto';

export class ConfigResponseMapper {
  static toDto(config: SystemConfig): ConfigEntryResponseDto {
    return {
      id: config.id.toString(),
      key: config.key.toString(),
      country: config.country,
      description: config.description,
      valueType: config.valueType,
      valueAmountCents: config.valueAmountCents !== null ? config.valueAmountCents.toString() : null,
      valueInt: config.valueInt,
      valueBoolean: config.valueBoolean,
      valueJson: config.valueJson,
      isActive: config.isActive,
      createdAt: config.createdAt.toISOString(),
      updatedAt: config.updatedAt.toISOString(),
      version: config.version,
    };
  }

  static toDtoMany(configs: SystemConfig[]): ConfigEntryResponseDto[] {
    return configs.map((c) => this.toDto(c));
  }
}


