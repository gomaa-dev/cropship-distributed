import { faker } from '@faker-js/faker';

import { CreateFarmerCommand } from '../../../modules/supplier/internal/application/commands/create-farmer.command';
import { CreateWholesalerCommand } from '../../../modules/supplier/internal/application/commands/create-wholesaler.command';
import { Farmer } from '../../../modules/supplier/internal/domain/models/farmer.entity';
import { Wholesaler } from '../../../modules/supplier/internal/domain/models/wholesaler.entity';
import { UserId } from '../../domain/value-object/user-id.vo';

export const createTestFarmer = (overrides?: Partial<CreateFarmerCommand>): Farmer => {
  const command: CreateFarmerCommand = {
    userId: overrides?.userId ?? UserId.create().value,
    businessName: overrides?.businessName ?? faker.company.name(),
    location: overrides?.location ?? faker.location.city(),
    contactPhone: overrides?.contactPhone ?? faker.phone.number(),
    contactEmail: overrides?.contactEmail ?? faker.internet.email(),
    farmSize: overrides?.farmSize ?? faker.number.int({ min: 1, max: 100 }),
    farmType: overrides?.farmType ?? 'organic',
    organicCertified: overrides?.organicCertified ?? true,
    certifications: overrides?.certifications ?? ['ISO'],
    irrigationType: overrides?.irrigationType ?? 'drip',
    soilType: overrides?.soilType ?? 'clay',
  };
  return Farmer.create(command);
};

export const createTestWholesaler = (overrides?: Partial<CreateWholesalerCommand>): Wholesaler => {
  const command: CreateWholesalerCommand = {
    userId: overrides?.userId ?? UserId.create().value,
    businessName: overrides?.businessName ?? faker.company.name(),
    location: overrides?.location ?? faker.location.city(),
    contactPhone: overrides?.contactPhone ?? faker.phone.number(),
    contactEmail: overrides?.contactEmail ?? faker.internet.email(),
    warehouseSize: overrides?.warehouseSize ?? faker.number.int({ min: 100, max: 1000 }),
    storageCapacity: overrides?.storageCapacity ?? faker.number.int({ min: 1000, max: 10000 }),
    tradeLicense: overrides?.tradeLicense ?? faker.string.alphanumeric(10),
    taxNumber: overrides?.taxNumber ?? faker.string.alphanumeric(10),
    deliveryRadius: overrides?.deliveryRadius ?? faker.number.int({ min: 10, max: 100 }),
    minOrderQuantity: overrides?.minOrderQuantity ?? faker.number.int({ min: 1, max: 10 }),
    supplierCount: overrides?.supplierCount ?? faker.number.int({ min: 1, max: 20 }),
  };
  return Wholesaler.create(command);
};
