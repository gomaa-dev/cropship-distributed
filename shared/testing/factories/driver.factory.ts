import { Driver } from '../../../modules/logistics/internal/domain/models/driver.aggregate';
import { Vehicle } from '../../../modules/logistics/internal/domain/value-objects/vehicle.vo';
import { UserId } from '../../domain/value-object/user-id.vo';
import { faker } from '../utils/faker';

export const createTestDriver = (
  overrides: Partial<{
    userId: string;
    vehicleType: string;
    vehicleNumber: string;
    licensePlate: string;
    maxVolumeLiters: number;
    maxWeightKg: number;
  }> = {},
): Driver => {
  const userId = overrides.userId 
    ? UserId.fromString(overrides.userId) 
    : UserId.fromString(faker.string.uuid());

  const vehicle = Vehicle.create({
    type: overrides.vehicleType ?? 'MOTORCYCLE',
    number: overrides.vehicleNumber ?? faker.vehicle.vrm(),
    licensePlate: overrides.licensePlate ?? faker.vehicle.vrm(),
    maxVolumeLiters: overrides.maxVolumeLiters ?? 100,
    maxWeightKg: overrides.maxWeightKg ?? 50,
    hasRefrigeration: false,
  });

  return Driver.create(userId, vehicle);
};

