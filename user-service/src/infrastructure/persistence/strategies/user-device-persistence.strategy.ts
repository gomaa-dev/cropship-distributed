import { Injectable } from '@nestjs/common';
import { Prisma, DevicePlatform as PrismaDevicePlatform } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { UserDevice, UserDeviceProps } from '../../../domain/aggregates/entities/user-device.entity';
import { UserDevicePersistenceMapper, UserDevicePersistenceProps } from '../mappers/user-device-persistence.mapper';

@Injectable()
export class UserDevicePersistenceStrategy extends BasePersistenceStrategy<
  UserDevice,
  UserDeviceProps,
  UserDevicePersistenceProps,
  Prisma.UserDeviceEntityCreateInput,
  Prisma.UserDeviceEntityUpdateInput
> {
  toPrismaCreate(device: UserDevice): Prisma.UserDeviceEntityCreateInput {
    const props = UserDevicePersistenceMapper.toPersistence(device);
    return {
      id: props.id,
      deviceId: props.deviceId,
      deviceToken: props.deviceToken,
      platform: props.platform as PrismaDevicePlatform,
      tokenProvider: props.tokenProvider,
      deviceName: props.deviceName,
      deviceModel: props.deviceModel,
      osVersion: props.osVersion,
      appVersion: props.appVersion,
      isActive: props.isActive,
      firstSeenAt: props.firstSeenAt,
      lastActiveAt: props.lastActiveAt,
      lastUsedAt: props.lastUsedAt,
      deletedAt: props.deletedAt,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
      user: {
        connect: { id: props.userId }
      }
    };
  }

  toPrismaUpdateWithDiff(device: UserDevice, original: UserDevicePersistenceProps): Prisma.UserDeviceEntityUpdateInput {
    const current = UserDevicePersistenceMapper.toPersistence(device);
    const diff = this.computeDiff(original, current, {
      immutableFields: ['id', 'createdAt'],
    }) as any;

    if (diff.userId) {
      const newUserId = diff.userId;
      delete diff.userId;
      diff.user = {
        connect: { id: newUserId },
      };
    }

    return diff;
  }
}



