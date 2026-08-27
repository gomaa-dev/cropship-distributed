import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { PaymentRepository } from '@modules/payment/infrastructure/persistence/payment.repository';
import { PaymentPersistenceStrategy } from '@modules/payment/infrastructure/persistence/payment.persistence-strategy';
import { createTestPayment } from '@shared/testing/factories/payment.factory';
import { Money } from '@shared/domain/value-object/money.vo';
import { faker } from '@shared/testing/utils/faker';

describe('PaymentRepository (Integration)', () => {
  let repository: PaymentRepository;
  let prisma: any;
  let testCustomer: any;
  let testOrder: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new PaymentPersistenceStrategy();
    repository = new PaymentRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
    
    // Create dependencies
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

    testOrder = await prisma.orderEntity.create({
      data: {
        id: faker.string.uuid(),
        orderNumber: 'ORD-' + faker.string.numeric(6),
        customer: { connect: { id: testCustomer.id } },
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
  });

  describe('save', () => {
    it('should create a new Payment', async () => {
      const payment = createTestPayment({
        customerId: testCustomer.id,
        orderId: testOrder.id,
        amount: Money.fromDecimal(100)
      });

      await repository.save(payment);

      const dbPayment = await prisma.paymentEntity.findUnique({
        where: { id: payment.id.toString() }
      });
      expect(dbPayment).toBeDefined();
      expect(dbPayment!.id).toBe(payment.id.toString());
      expect(dbPayment!.orderId).toBe(testOrder.id);
    });

    it('should update an existing Payment with manual status', async () => {
      const payment = createTestPayment({
        customerId: testCustomer.id,
        orderId: testOrder.id,
        amount: Money.fromDecimal(100)
      });
      await repository.save(payment);

      payment.requestManualPayment('admin-1', new Date(), 'ORD-1');
      await repository.save(payment);

      const dbPayment = await prisma.paymentEntity.findUnique({
        where: { id: payment.id.toString() }
      });
      expect(dbPayment!.status).toBe('PAYMENT_REQUESTED');
      expect(dbPayment!.manualPaymentRequestedAt).toBeDefined();
    });
  });

  describe('findById', () => {
    it('should find payment by id', async () => {
      const payment = createTestPayment({
        customerId: testCustomer.id,
        orderId: testOrder.id
      });
      await repository.save(payment);

      const found = await repository.findById(payment.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(payment.id.toString());
    });
  });
});
