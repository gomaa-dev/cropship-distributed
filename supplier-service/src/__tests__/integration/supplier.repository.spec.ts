import { faker } from '@shared/testing/utils/faker';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { createTestFarmer, createTestWholesaler } from '@shared/testing/factories/supplier.factory';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { SupplierRepository } from '../../infra/repos/supplier.repository';
import { SupplierPersistenceStrategy } from '../../infra/mappers/supplier-persistence.strategy';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';
import { SupplierType } from '@shared/domain/enums';
import { Farmer } from '../../domain/models/farmer.entity';
import { Wholesaler } from '../../domain/models/wholesaler.entity';

describe('SupplierRepository (Integration)', () => {
  let repository: SupplierRepository;
  let prisma: any;
  let testUser: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new SupplierPersistenceStrategy();
    repository = new SupplierRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create a user for foreign key constraints
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Supplier User',
        role: 'SUPPLIER',
        country: 'EG'
      },
    });
  });

  describe('save', () => {
    it('should create a new farmer supplier', async () => {
      const farmer = createTestFarmer({
        userId: testUser.id,
      });

      await repository.save(farmer);

      const dbSupplier = await prisma.supplierEntity.findUnique({
        where: { id: farmer.id.toString() },
      });
      expect(dbSupplier).toBeDefined();
      expect(dbSupplier!.type).toBe(SupplierType.FARMER);
      expect(dbSupplier!.farmSize).toBe(farmer.farmSize);
    });

    it('should create a new wholesaler supplier', async () => {
      const wholesaler = createTestWholesaler({
        userId: testUser.id,
      });

      await repository.save(wholesaler);

      const dbSupplier = await prisma.supplierEntity.findUnique({
        where: { id: wholesaler.id.toString() },
      });
      expect(dbSupplier).toBeDefined();
      expect(dbSupplier!.type).toBe(SupplierType.WHOLESALER);
      expect(dbSupplier!.warehouseSize).toBe(wholesaler.warehouseSize);
    });

    it('should update an existing supplier with optimistic locking', async () => {
      const farmer = createTestFarmer({
        userId: testUser.id,
      });
      await repository.save(farmer);

      const dbBefore = await prisma.supplierEntity.findUnique({
        where: { id: farmer.id.toString() },
      });
      const initialVersion = dbBefore!.version;

      farmer.updateProfile({ businessName: 'Updated Farm Name' });
      await repository.save(farmer);

      const dbAfter = await prisma.supplierEntity.findUnique({
        where: { id: farmer.id.toString() },
      });
      expect(dbAfter!.businessName).toBe('Updated Farm Name');
      expect(dbAfter!.version).toBe(initialVersion + 1);
    });

    it('should throw ConcurrencyException on version mismatch', async () => {
      const farmer = createTestFarmer({
        userId: testUser.id,
      });
      await repository.save(farmer);

      // Simulate concurrent update by manual DB update
      await prisma.supplierEntity.update({
        where: { id: farmer.id.toString() },
        data: { version: { increment: 1 } }
      });

      farmer.updateProfile({ businessName: 'Concurrent Update' });
      
      await expect(repository.save(farmer)).rejects.toThrow(ConcurrencyException);
    });
  });

  describe('findById', () => {
    it('should find farmer and rehydrate correct type', async () => {
      const farmer = createTestFarmer({
        userId: testUser.id,
      });
      await repository.save(farmer);

      const found = await repository.findById(farmer.id);

      expect(found).toBeInstanceOf(Farmer);
      expect(found!.id.toString()).toBe(farmer.id.toString());
      expect((found as Farmer).farmSize).toBe(farmer.farmSize);
    });

    it('should find wholesaler and rehydrate correct type', async () => {
      const wholesaler = createTestWholesaler({
        userId: testUser.id,
      });
      await repository.save(wholesaler);

      const found = await repository.findById(wholesaler.id);

      expect(found).toBeInstanceOf(Wholesaler);
      expect(found!.id.toString()).toBe(wholesaler.id.toString());
      expect((found as Wholesaler).warehouseSize).toBe(wholesaler.warehouseSize);
    });
  });
});
