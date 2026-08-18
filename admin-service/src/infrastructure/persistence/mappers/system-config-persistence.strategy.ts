import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { SystemConfig, SystemConfigProps } from '../../../domain/aggregates/system-config.aggregate';
import { SystemConfigPersistenceMapper, SystemConfigPersistenceProps } from './system-config-persistence.mapper';

@Injectable()
export class SystemConfigPersistenceStrategy extends BasePersistenceStrategy<
  SystemConfig,
  SystemConfigProps,
  SystemConfigPersistenceProps,
  Prisma.SystemConfigEntityCreateInput,
  Prisma.SystemConfigEntityUpdateInput
> {
  toPrismaCreate(config: SystemConfig): Prisma.SystemConfigEntityCreateInput {
    const props = SystemConfigPersistenceMapper.toPersistence(config);
    return {
      id: props.id,
      key: props.key,
      country: props.country,
      description: props.description,
      valueType: props.valueType,
      valueAmountCents: props.valueAmountCents,
      valueInt: props.valueInt,
      valueBoolean: props.valueBoolean,
      valueJson: props.valueJson === null ? Prisma.DbNull : (props.valueJson as Prisma.InputJsonValue),
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1,
    };
  }

  toPrismaUpdateWithDiff(
    config: SystemConfig,
    original: SystemConfigPersistenceProps,
  ): Prisma.SystemConfigEntityUpdateInput {
    const current = SystemConfigPersistenceMapper.toPersistence(config);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'key', 'country', 'createdAt', 'version'],
      excludeFields: ['valueJson'],
      includeVersion: true,
    });

    const valueJsonChanged = !this.isEqual(original.valueJson, current.valueJson);

    if (Object.keys(scalarDiff).length > 0 || valueJsonChanged) {
      const { valueJson, ...restDiff } = scalarDiff as Record<string, unknown>;
      const updateData: Prisma.SystemConfigEntityUpdateInput = {
        ...restDiff,
        updatedAt: current.updatedAt,
      };

      if (valueJsonChanged) {
        updateData.valueJson = current.valueJson === null ? Prisma.DbNull : (current.valueJson as Prisma.InputJsonValue);
        if (!updateData.version) {
          updateData.version = { increment: 1 };
        }
      }

      return updateData;
    }

    return {};
  }
}
