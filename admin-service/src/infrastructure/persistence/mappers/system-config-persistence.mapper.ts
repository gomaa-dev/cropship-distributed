import { Prisma } from '@prisma/client';
import { SystemConfigEntitySchema } from 'generated/zod';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { SystemConfig } from '../../../domain/aggregates/system-config.aggregate';
import { SystemConfigId, SystemConfigKey } from '../../../domain/types/system-config.types';

export interface SystemConfigPersistenceProps {
  id: string;
  key: string;
  country: UserCountry | null;
  description: string | null;
  valueType: SystemConfigValueType;
  valueAmountCents: bigint | null;
  valueInt: number | null;
  valueBoolean: boolean | null;
  valueJson: Prisma.InputJsonValue | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class SystemConfigPersistenceMapper {
  static toDomain(raw: unknown): SystemConfig {
    const validated = SystemConfigEntitySchema.parse(raw);

    return SystemConfig.rehydrate({
      id: SystemConfigId.fromString(validated.id),
      key: SystemConfigKey.fromString(validated.key),
      country: validated.country as UserCountry | null,
      description: validated.description ?? null,
      valueType: validated.valueType as SystemConfigValueType,
      valueAmountCents: validated.valueAmountCents !== null && validated.valueAmountCents !== undefined ? BigInt(validated.valueAmountCents) : null,
      valueInt: validated.valueInt ?? null,
      valueBoolean: validated.valueBoolean ?? null,
      valueJson: validated.valueJson ?? null,
      isActive: validated.isActive,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: validated.version,
    });
  }

  static toDomainMany(raw: unknown[]): SystemConfig[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(config: SystemConfig): SystemConfigPersistenceProps {
    const props = config.getOriginalState();
    return {
      id: props.id.value,
      key: props.key.toString(),
      country: props.country,
      description: props.description,
      valueType: props.valueType,
      valueAmountCents: props.valueAmountCents,
      valueInt: props.valueInt,
      valueBoolean: props.valueBoolean,
      valueJson: props.valueJson as Prisma.InputJsonValue,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }
}
