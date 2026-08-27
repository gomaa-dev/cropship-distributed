import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { CartRepository } from '@modules/cart/infra/repos/cart.repository';
import { CartPersistenceStrategy } from '@modules/cart/infra/mappers/cart-persistence.strategy';
import { createTestCart } from '@shared/testing/factories/cart.factory';
import { faker } from '@shared/testing/utils/faker';

describe('CartRepository (Integration)', () => {
  let repository: CartRepository;
  let prisma: any;
  let testCustomer: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new CartPersistenceStrategy();
    repository = new CartRepository(prisma, strategy);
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
  });

  describe('save', () => {
    it('should create a new Cart', async () => {
      const cart = createTestCart({ customerId: testCustomer.id });

      await repository.save(cart);

      const dbCart = await prisma.cartEntity.findUnique({
        where: { id: cart.id.toString() }
      });
      expect(dbCart).toBeDefined();
      expect(dbCart!.customerId).toBe(testCustomer.id);
    });
  });

  describe('findById', () => {
    it('should find cart by id', async () => {
      const cart = createTestCart({ customerId: testCustomer.id });
      await repository.save(cart);

      const found = await repository.findById(cart.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(cart.id.toString());
    });
  });
});
