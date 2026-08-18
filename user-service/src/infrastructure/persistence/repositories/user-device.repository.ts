import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { IUserDeviceRepository } from '../../../domain/contracts/user-device.repository.interface';
import { UserDevice, UserDeviceProps } from '../../../domain/aggregates/entities/user-device.entity';
import { UserDevicePersistenceMapper, UserDevicePersistenceProps } from '../mappers/user-device-persistence.mapper';
import { UserDevicePersistenceStrategy } from '../strategies/user-device-persistence.strategy';

@Injectable()
export class UserDeviceRepository
  extends BaseRepository<UserDevice, UserDeviceProps, UserDevicePersistenceProps, UserDevicePersistenceStrategy>
  implements IUserDeviceRepository
{
  constructor(prisma: PrismaService, strategy: UserDevicePersistenceStrategy) {
    super(prisma, strategy, 'userDeviceEntity');
  }

  protected trackState(device: UserDevice): void {
    const persistenceProps = { ...UserDevicePersistenceMapper.toPersistence(device) };
    this.snapshots.set(device, persistenceProps);
  }

  async findById(id: string): Promise<UserDevice | null> {
    const raw = await this.prisma.userDeviceEntity.findUnique({
      where: { id },
    });
    if (!raw) return null;

    const device = UserDevicePersistenceMapper.toDomain(raw);
    this.trackState(device);
    return device;
  }

  async findByToken(token: string): Promise<UserDevice | null> {
    const raw = await this.prisma.userDeviceEntity.findUnique({
      where: { deviceToken: token },
    });
    if (!raw) return null;

    const device = UserDevicePersistenceMapper.toDomain(raw);
    this.trackState(device);
    return device;
  }

  async findByUserAndDevice(userId: UserId, deviceId: string): Promise<UserDevice | null> {
    const raw = await this.prisma.userDeviceEntity.findUnique({
      where: {
        userId_deviceId: {
          userId: userId.value,
          deviceId: deviceId,
        },
      },
    });
    if (!raw) return null;

    const device = UserDevicePersistenceMapper.toDomain(raw);
    this.trackState(device);
    return device;
  }

  async findByUserId(userId: UserId): Promise<UserDevice[]> {
    const raws = await this.prisma.userDeviceEntity.findMany({
      where: { userId: userId.value },
    });
    return raws.map(raw => {
      const device = UserDevicePersistenceMapper.toDomain(raw);
      this.trackState(device);
      return device;
    });
  }

  async findActiveByUserId(userId: UserId): Promise<UserDevice[]> {
    const raws = await this.prisma.userDeviceEntity.findMany({
      where: { userId: userId.value, isActive: true, deletedAt: null },
    });
    return raws.map(raw => {
      const device = UserDevicePersistenceMapper.toDomain(raw);
      this.trackState(device);
      return device;
    });
  }

  async deleteStaleDevices(daysThreshold: number): Promise<number> {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() - daysThreshold);

    const result = await this.prisma.userDeviceEntity.deleteMany({
      where: {
        lastActiveAt: { lt: threshold },
      },
    });
    return result.count;
  }
}



