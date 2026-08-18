import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';
import { GeoCoordinate } from '@logistics/domain/value-objects/geo-coordinate.vo';

import { UserId } from '@user/domain/value-objects/user-id.vo';

import { Driver } from '../aggregates/driver.aggregate';

import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export abstract class IDriverRepository {
  abstract save(driver: Driver, context?: TransactionContext): Promise<void>;
  abstract findById(id: DriverId): Promise<Driver | null>;
  abstract findByUserId(userId: UserId): Promise<Driver | null>;
  abstract findAvailableByProximity(
    location: GeoCoordinate,
    radiusMeters: number,
  ): Promise<Driver[]>;
}


