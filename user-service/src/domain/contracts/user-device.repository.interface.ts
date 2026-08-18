import { UserId } from '@user/domain/value-objects/user-id.vo';
import { UserDevice } from '../aggregates/entities/user-device.entity';

export abstract class IUserDeviceRepository {
  abstract save(device: UserDevice): Promise<void>;
  abstract findById(id: string): Promise<UserDevice | null>;
  abstract findByToken(token: string): Promise<UserDevice | null>;
  abstract findByUserAndDevice(userId: UserId, deviceId: string): Promise<UserDevice | null>;
  abstract findByUserId(userId: UserId): Promise<UserDevice[]>;
  abstract findActiveByUserId(userId: UserId): Promise<UserDevice[]>;
  abstract deleteStaleDevices(daysThreshold: number): Promise<number>;
}


