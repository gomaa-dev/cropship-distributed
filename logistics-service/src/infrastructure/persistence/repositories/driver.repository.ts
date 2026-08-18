import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';
import { GeoCoordinate } from '@logistics/domain/value-objects/geo-coordinate.vo';

import { UserId } from '@user/domain/value-objects/user-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { IDriverRepository } from '../../../domain/contracts/driver.repository.interface';
import { Driver, DriverProps } from '../../../domain/aggregates/driver.aggregate';
import {
  DriverPersistenceMapper,
  DriverPersistenceProps,
} from '../mappers/driver-persistence.mapper';
import { DriverPersistenceStrategy } from '../mappers/driver-persistence.strategy';

@Injectable()
export class DriverRepository
  extends BaseRepository<Driver, DriverProps, DriverPersistenceProps, DriverPersistenceStrategy>
  implements IDriverRepository
{
  constructor(prisma: PrismaService, strategy: DriverPersistenceStrategy) {
    super(prisma, strategy, 'driverEntity');
  }

  protected trackState(driver: Driver): void {
    const persistenceProps = DriverPersistenceMapper.toPersistence(driver);
    this.snapshots.set(driver, persistenceProps);
  }

  override async save(driver: Driver): Promise<void> {
    await super.save(driver);
  }

  protected override async getUpdateContext(_id: string, _tx: PrismaClient) {
    return [];
  }

  async findById(id: DriverId): Promise<Driver | null> {
    const raw = await this.prisma.driverEntity.findUnique({
      where: { id: id.toString() },
    });

    if (!raw) return null;

    const driver = DriverPersistenceMapper.toDomain(raw);
    this.trackState(driver);
    return driver;
  }

  async findByUserId(userId: UserId): Promise<Driver | null> {
    const raw = await this.prisma.driverEntity.findUnique({
      where: { userId: userId.toString() },
    });

    if (!raw) return null;

    const driver = DriverPersistenceMapper.toDomain(raw);
    this.trackState(driver);
    return driver;
  }

  async findAvailableByProximity(location: GeoCoordinate, radiusMeters: number): Promise<Driver[]> {
    const rawDrivers = await this.prisma.driverEntity.findMany({
      where: {
        status: 'AVAILABLE',
        currentLat: { not: null },
        currentLng: { not: null },
      },
    });

    const drivers = rawDrivers.map((raw) => DriverPersistenceMapper.toDomain(raw));
    drivers.forEach((d) => this.trackState(d));

    return drivers.filter((driver) => {
      const driverLoc = driver.currentLocation;
      return driverLoc && driverLoc.distanceTo(location) <= radiusMeters;
    });
  }
}


