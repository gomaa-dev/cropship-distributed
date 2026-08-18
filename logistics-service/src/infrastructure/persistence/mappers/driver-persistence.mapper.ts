import { Prisma } from '@prisma/client';
import { DriverEntitySchema } from 'generated/zod';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { DriverStatus } from '../../../domain/enums/prisma-enums';
import { GeoCoordinate } from '@logistics/domain/value-objects/geo-coordinate.vo';

import { Driver } from '../../../domain/aggregates/driver.aggregate';
import { Vehicle } from '../../../domain/value-objects/vehicle.vo';

export interface DriverPersistenceProps {
  id: string;
  userId: string;
  vehicleType: string | null;
  vehicleNumber: string | null;
  licensePlate: string | null;
  maxVolumeL: number | null;
  maxWeightKg: number | null;
  hasRefrigeration: boolean;
  currentLat: number | null;
  currentLng: number | null;
  locationUpdatedAt: Date | null;
  status: DriverStatus;
  rating: number | null;
  totalDeliveries: number;
  activeOrders: number;
  createdAt: Date;
  updatedAt: Date;
  version: number;
}

export class DriverPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): Driver {
    const rawObj = raw as any;
    const preparedRaw = {
      ...rawObj,
      maxVolumeL:
        rawObj?.maxVolumeL != null && !(rawObj.maxVolumeL instanceof Prisma.Decimal)
          ? new Prisma.Decimal(rawObj.maxVolumeL)
          : rawObj?.maxVolumeL ?? null,
      maxWeightKg:
        rawObj?.maxWeightKg != null && !(rawObj.maxWeightKg instanceof Prisma.Decimal)
          ? new Prisma.Decimal(rawObj.maxWeightKg)
          : rawObj?.maxWeightKg ?? null,
      rating:
        rawObj?.rating != null && !(rawObj.rating instanceof Prisma.Decimal)
          ? new Prisma.Decimal(rawObj.rating)
          : rawObj?.rating ?? null,
    };

    const validated = DriverEntitySchema.parse(preparedRaw);

    const vehicle =
      validated.vehicleType && validated.licensePlate
        ? Vehicle.create({
            type: validated.vehicleType,
            number: validated.vehicleNumber ?? '',
            licensePlate: validated.licensePlate,
            maxVolumeLiters: validated.maxVolumeL ? Number(validated.maxVolumeL) : 0,
            maxWeightKg: validated.maxWeightKg ? Number(validated.maxWeightKg) : 0,
            hasRefrigeration: validated.hasRefrigeration ?? false,
          })
        : null;

    const currentLocation =
      validated.currentLat && validated.currentLng
        ? GeoCoordinate.create(validated.currentLat, validated.currentLng)
        : null;

    return Driver.rehydrate({
      id: DriverId.fromString(validated.id),
      userId: UserId.fromString(validated.userId),
      vehicle,
      currentLocation,
      locationUpdatedAt: validated.locationUpdatedAt ?? null,
      status: validated.status as DriverStatus,
      rating: validated.rating ? Number(validated.rating) : null,
      totalDeliveries: validated.totalDeliveries,
      activeOrders: validated.activeOrders,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      version: validated.version,
    });
  }

  static toDomainMany(raw: unknown[]): Driver[] {
    return raw.map((i) => this.toDomain(i));
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(driver: Driver): DriverPersistenceProps {
    const vehicle = driver.vehicle;
    const location = driver.currentLocation;

    return {
      id: driver.id.toString(),
      userId: driver.userId.toString(),
      vehicleType: vehicle?.type ?? null,
      vehicleNumber: vehicle?.number ?? null,
      licensePlate: vehicle?.licensePlate ?? null,
      maxVolumeL: vehicle?.maxVolumeLiters ?? null,
      maxWeightKg: vehicle?.maxWeightKg ?? null,
      hasRefrigeration: vehicle?.hasRefrigeration ?? false,
      currentLat: location?.latitude ?? null,
      currentLng: location?.longitude ?? null,
      locationUpdatedAt: driver.locationUpdatedAt,
      status: driver.status,
      rating: driver.rating,
      totalDeliveries: driver.totalDeliveries,
      activeOrders: driver.activeOrders,
      createdAt: driver.createdAt,
      updatedAt: driver.updatedAt,
      version: driver.version,
    };
  }
}


