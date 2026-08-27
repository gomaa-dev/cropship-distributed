import { faker } from '@shared/testing/utils/faker';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { createTestCustomer } from '@shared/testing/factories/customer.factory';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { CustomerRepository } from '@modules/customer/infra/repos/customer.repository';
import { CustomerPersistenceStrategy } from '@modules/customer/infra/mappers/customer/customer-persistence.strategy';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';

describe('CustomerRepository (Integration)', () => {
  let repository: CustomerRepository;
  let prisma: any;
  let testUser: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new CustomerPersistenceStrategy();
    repository = new CustomerRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create a user for foreign key constraints
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Customer User',
        role: 'CUSTOMER',
      },
    });
  });

  describe('save', () => {
    it('should create a new customer', async () => {
      const customer = createTestCustomer({
        userId: testUser.id,
      });

      await repository.save(customer);

      const dbCustomer = await prisma.customerEntity.findUnique({
        where: { id: customer.id.toString() },
      });
      expect(dbCustomer).toBeDefined();
      expect(dbCustomer!.userId).toBe(testUser.id);
    });

    it('should update an existing customer with optimistic locking', async () => {
      const customer = createTestCustomer({
        userId: testUser.id,
      });
      await repository.save(customer);

      // Reload to ensure state tracking
      const saved = await repository.findByUserId(UserId.fromString(testUser.id));
      const initialVersion = saved!.toObject().version;

      saved!.awardLoyaltyPoints(50, 'Test points');
      await repository.save(saved!);

      const dbCustomerAfter = await prisma.customerEntity.findUnique({
        where: { id: saved!.id.toString() },
      });
      expect(dbCustomerAfter!.loyaltyPoints).toBe(50);
      expect(dbCustomerAfter!.version).toBe(initialVersion + 1);
    });

    it('should throw ConcurrencyException on version mismatch', async () => {
      const customer = createTestCustomer({
        userId: testUser.id,
      });
      await repository.save(customer);

      const saved = await repository.findByUserId(UserId.fromString(testUser.id));

      // Simulate concurrent update
      await prisma.customerEntity.update({
        where: { id: saved!.id.toString() },
        data: { version: { increment: 1 } },
      });

      saved!.awardLoyaltyPoints(100, 'Concurrent');

      await expect(repository.save(saved!)).rejects.toThrow(ConcurrencyException);
    });
  });

  describe('findById', () => {
    it('should find customer by id', async () => {
      const customer = createTestCustomer({
        userId: testUser.id,
      });
      await repository.save(customer);

      const found = await repository.findById(customer.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(customer.id.toString());
    });
  });

  describe('findByUserId', () => {
    it('should find customer by userId', async () => {
      const customer = createTestCustomer({
        userId: testUser.id,
      });
      await repository.save(customer);

      const found = await repository.findByUserId(UserId.fromString(testUser.id));

      expect(found).not.toBeNull();
      expect(found!.userId.toString()).toBe(testUser.id);
    });
  });
});
