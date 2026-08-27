import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { ProductRepository } from '../../../infra/repos/product.repository';
import { ProductPersistenceStrategy } from '../../../infra/mappers/product-persistence.strategy';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { createTestProduct } from '@shared/testing/factories/product.factory';
import { faker } from '@faker-js/faker';

describe('ProductRepository (Integration)', () => {
  let repository: ProductRepository;
  let prisma: any;
  let testSupplier: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new ProductPersistenceStrategy();
    repository = new ProductRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create a user for the supplier
    const testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Supplier User',
        role: 'SUPPLIER',
      },
    });

    // Create a supplier for foreign key constraints
    testSupplier = await prisma.supplierEntity.create({
      data: {
        id: faker.string.uuid(),
        userId: testUser.id,
        businessName: 'Test Farm',
        type: 'FARMER',
      },
    });
  });

  describe('save', () => {
    it('should create a new product', async () => {
      const product = createTestProduct({
        supplierId: testSupplier.id,
        nameEn: 'Test Product',
        nameAr: 'منتج تجريبي',
      });

      await repository.save(product);

      expect(product.id.toString()).toBeDefined();
      expect(product.nameEn).toBe('Test Product');

      const dbProduct = await prisma.productEntity.findUnique({
        where: { id: product.id.toString() },
      });
      expect(dbProduct).toBeDefined();
      expect(dbProduct!.nameEn).toBe('Test Product');
      expect(dbProduct!.nameAr).toBe('منتج تجريبي');
    });
  });

  describe('findById', () => {
    it('should find product by id', async () => {
      const product = createTestProduct({
        supplierId: testSupplier.id,
        nameEn: 'Findable Product',
      });
      await repository.save(product);

      const found = await repository.findById(product.id);

      expect(found).not.toBeNull();
      expect(found!.nameEn).toBe('Findable Product');
    });

    it('should return null if not found', async () => {
      const found = await repository.findById(ProductId.fromString(faker.string.uuid()));
      expect(found).toBeNull();
    });
  });

  describe('save', () => {
    it('should update an existing product', async () => {
      const product = createTestProduct({
        supplierId: testSupplier.id,
      });
      await repository.save(product);

      product.adjustStock(100, 'Initial Stock', 'admin');
      await repository.save(product);

      const dbProduct = await prisma.productEntity.findUnique({
        where: { id: product.id.toString() },
      });
      expect(dbProduct!.currentStock).toBe(100);
    });
  });
});
