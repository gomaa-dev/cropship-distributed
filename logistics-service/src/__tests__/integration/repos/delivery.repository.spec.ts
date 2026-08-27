import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { DeliveryRepository } from '@modules/logistics/infra/repos/delivery.repository';
import { DeliveryPersistenceStrategy } from '@modules/logistics/infra/mappers/delivery-persistence.strategy';
import { createTestDelivery } from '@shared/testing/factories/delivery.factory';
import { faker } from '@shared/testing/utils/faker';

describe('DeliveryRepository (Integration)', () => {
  let repository: DeliveryRepository;
  let prisma: any;
  let testOrder: any;
  let testDriver: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new DeliveryPersistenceStrategy();
    repository = new DeliveryRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
    
    // Create dependencies
    const testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Test Customer',
        role: 'CUSTOMER',
      }
    });

    const testCustomer = await prisma.customerEntity.create({
      data: {
        id: faker.string.uuid(),
        userId: testUser.id,
        type: 'CONSUMER',
      }
    });

    testOrder = await prisma.orderEntity.create({
      data: {
        id: faker.string.uuid(),
        orderNumber: 'ORD-' + faker.string.numeric(6),
        customerId: testCustomer.id,
        status: 'PENDING',
        totalAmount: 10000n,
        discount: 0n,
        deliveryFee: 0n,
        tax: 0n,
        finalAmount: 10000n,
        paymentStatus: 'PENDING',
        deliveryStatus: 'PROCESSING',
        deliveryAddressSnapshot: {},
        version: 1,
      }
    });

    const driverUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Test Driver',
        role: 'DRIVER',
      }
    });

    testDriver = await prisma.driverEntity.create({
      data: {
        id: faker.string.uuid(),
        userId: driverUser.id,
        status: 'AVAILABLE',
        version: 1,
      }
    });
  });

  describe('save', () => {
    it('should create a new Delivery', async () => {
      const delivery = createTestDelivery({
        orderId: testOrder.id,
        driverId: testDriver.id
      });

      await repository.save(delivery);

      const dbDelivery = await prisma.deliveryEntity.findUnique({
        where: { id: delivery.id.toString() }
      });
      expect(dbDelivery).toBeDefined();
      expect(dbDelivery!.orderId).toBe(testOrder.id);
    });
  });

  describe('findById', () => {
    it('should find delivery by id', async () => {
      const delivery = createTestDelivery({
        orderId: testOrder.id,
        driverId: testDriver.id
      });
      await repository.save(delivery);

      const found = await repository.findById(delivery.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(delivery.id.toString());
    });
  });
});
