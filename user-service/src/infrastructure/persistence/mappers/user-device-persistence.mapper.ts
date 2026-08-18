import { UserDeviceEntitySchema } from 'generated/zod';
import { DevicePlatform } from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { TokenProvider } from '../../../domain/enums/token-provider.enum';
import { UserDevice } from '../../../domain/aggregates/entities/user-device.entity';
import { UserDeviceId } from '../../../domain/aggregates/value-objects/user-device-id.vo';

export interface UserDevicePersistenceProps {
  id: string;
  userId: string;
  deviceId: string | null;
  deviceToken: string;
  platform: DevicePlatform;
  tokenProvider: TokenProvider;
  deviceName: string | null;
  deviceModel: string | null;
  osVersion: string | null;
  appVersion: string | null;
  isActive: boolean;
  firstSeenAt: Date;
  lastActiveAt: Date;
  lastUsedAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class UserDevicePersistenceMapper {
  static toDomain(raw: any): UserDevice {
    // 1. Validate raw data from DB immediately
    const validated = UserDeviceEntitySchema.parse(raw);

    return UserDevice.rehydrate({
      id: UserDeviceId.fromString(validated.id),
      userId: UserId.fromString(validated.userId),
      deviceId: validated.deviceId,
      deviceToken: validated.deviceToken,
      platform: validated.platform as DevicePlatform,
      tokenProvider: validated.tokenProvider as TokenProvider,
      deviceName: validated.deviceName,
      deviceModel: validated.deviceModel,
      osVersion: validated.osVersion,
      appVersion: validated.appVersion,
      isActive: validated.isActive,
      firstSeenAt: validated.firstSeenAt,
      lastActiveAt: validated.lastActiveAt,
      lastUsedAt: validated.lastUsedAt,
      deletedAt: validated.deletedAt,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: validated.version,
    });
  }

  static toPersistence(device: UserDevice): UserDevicePersistenceProps {
    return {
      id: device.id.value,
      userId: device.userId.value,
      deviceId: device.deviceId,
      deviceToken: device.deviceToken,
      platform: device.platform,
      tokenProvider: device.tokenProvider,
      deviceName: device.deviceName,
      deviceModel: device.deviceModel,
      osVersion: device.osVersion,
      appVersion: device.appVersion,
      isActive: device.isActive,
      firstSeenAt: device.firstSeenAt,
      lastActiveAt: device.lastActiveAt,
      lastUsedAt: device.lastUsedAt,
      deletedAt: device.deletedAt,
      createdAt: device.createdAt,
      updatedAt: device.updatedAt,
      version: device.version,
    };
  }
}


