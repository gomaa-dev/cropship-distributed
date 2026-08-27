import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { OrderRepository } from '@modules/order/infrastructure/persistence/order.repository';
import { OrderPersistenceStrategy } from '@modules/order/infrastructure/persistence/order.persistence-strategy';
import { createTestOrder } from '@shared/testing/factories/order.factory';
import { faker } from '@shared/testing/utils/faker';
import { Money } from '@shared/domain/value-object/money.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';

describe('OrderRepository (Integration)', () => {
  let repository: OrderRepository;
  let prisma: any;
  let testCustomer: any;
  let testProduct: any;
  let testOrder: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new OrderPersistenceStrategy();
    repository = new OrderRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
    
    testCustomer = await prisma.customerEntity.create({
      data: {
        id: faker.string.uuid(),
        user: {
          create: {
            id: faker.string.uuid(),
            email: faker.internet.email(),
            password: 'hashed-password',
            name: 'Test Customer',
            role: 'CUSTOMER',
          }
        },
        type: 'CONSUMER',
      }
    });

    const supplierUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Supplier User',
        role: 'SUPPLIER',
      }
    });

    const testSupplier = await prisma.supplierEntity.create({
      data: {
        id: faker.string.uuid(),
        userId: supplierUser.id,
        type: 'FARMER',
        businessName: 'Test Farm',
        location: 'Cairo',
        contactPhone: '123456789',
        contactEmail: supplierUser.email,
        version: 1,
      }
    });

    testProduct = await prisma.productEntity.create({
      data: {
        id: faker.string.uuid(),
        name: 'Test Product',
        sku: 'SKU-' + faker.string.numeric(6),
        price: 10000n,
        unit: 'kg',
        currentStock: 100,
        isActive: true,
        version: 1,
        supplierId: testSupplier.id,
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
        items: {
          create: {
            productId: testProduct.id,
            productName: 'Test Product',
            unit: 'kg',
            quantity: 1,
            unitPrice: 10000n,
            subtotal: 10000n,
          }
        }
      }
    });
  });

  describe('save', () => {
    it('should create a new Order', async () => {
      const order = createTestOrder({ 
        customerId: testCustomer.id,
        productId: testProduct.id
      });

      await repository.save(order);

      const dbOrder = await prisma.orderEntity.findUnique({
        where: { id: order.id.toString() }
      });
      expect(dbOrder).toBeDefined();
      expect(dbOrder!.customerId).toBe(testCustomer.id);
    });
  });

  describe('findById', () => {
    it('should find order by id', async () => {
      const order = createTestOrder({ 
        customerId: testCustomer.id,
        productId: testProduct.id
      });
      await repository.save(order);

      const found = await repository.findById(order.id);
      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(order.id.toString());
    });
  });
});
