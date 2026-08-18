import { Injectable } from '@nestjs/common';
import { DriverStatus, Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { Driver, DriverProps } from '../../../domain/aggregates/driver.aggregate';
import { DriverPersistenceMapper, DriverPersistenceProps } from '../mappers/driver-persistence.mapper';

@Injectable()
export class DriverPersistenceStrategy extends BasePersistenceStrategy<
  Driver,
  DriverProps,
  DriverPersistenceProps,
  Prisma.DriverEntityCreateInput,
  Prisma.DriverEntityUpdateInput
> {
  /**
   * ATOMIC CREATE
   */
  toPrismaCreate(driver: Driver): Prisma.DriverEntityCreateInput {
    const props = DriverPersistenceMapper.toPersistence(driver);

    return {
      id: props.id,
      user: { connect: { id: props.userId } },
      vehicleType: props.vehicleType,
      vehicleNumber: props.vehicleNumber,
      licensePlate: props.licensePlate,
      maxVolumeL: props.maxVolumeL,
      maxWeightKg: props.maxWeightKg,
      currentLat: props.currentLat,
      currentLng: props.currentLng,
      locationUpdatedAt: props.locationUpdatedAt,
      status: props.status as DriverStatus,
      rating: props.rating,
      totalDeliveries: props.totalDeliveries,
      activeOrders: props.activeOrders,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1, // Initial version
    };
  }

  /**
   * REPLACE STRATEGY
   */
  toPrismaUpdate(driver: Driver): Prisma.DriverEntityUpdateInput {
    const props = DriverPersistenceMapper.toPersistence(driver);

    return {
      vehicleType: props.vehicleType,
      vehicleNumber: props.vehicleNumber,
      licensePlate: props.licensePlate,
      maxVolumeL: props.maxVolumeL,
      maxWeightKg: props.maxWeightKg,
      currentLat: props.currentLat,
      currentLng: props.currentLng,
      locationUpdatedAt: props.locationUpdatedAt,
      status: props.status as DriverStatus,
      rating: props.rating,
      totalDeliveries: props.totalDeliveries,
      activeOrders: props.activeOrders,
      updatedAt: props.updatedAt,
      version: { increment: 1 },
    };
  }

  /**
   * SURGICAL DIFF STRATEGY
   */
  toPrismaUpdateWithDiff(
    driver: Driver,
    original: DriverPersistenceProps,
  ): Prisma.DriverEntityUpdateInput {
    const current = DriverPersistenceMapper.toPersistence(driver);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'createdAt', 'version'],
      includeVersion: true,
    });

    const updateInput: any = {
      ...scalarDiff,
    };

    if (scalarDiff.status) {
      updateInput.status = scalarDiff.status as DriverStatus;
    }

    if (scalarDiff.maxVolumeL !== undefined) updateInput.maxVolumeL = scalarDiff.maxVolumeL;
    if (scalarDiff.maxWeightKg !== undefined) updateInput.maxWeightKg = scalarDiff.maxWeightKg;

    return updateInput as Prisma.DriverEntityUpdateInput;
  }
}



