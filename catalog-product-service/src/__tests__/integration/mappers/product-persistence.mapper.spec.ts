import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { SupplierId } from '@shared/domain/value-object/supplier-id.vo';
import { createTestProduct } from '@shared/testing/factories/product.factory';
import { ProductPersistenceMapper } from '../../../infra/mappers/product-persistence.mapper';
import { faker } from '@faker-js/faker';

describe('ProductPersistenceMapper (Integration)', () => {
  describe('toPersistence', () => {
    it('should map domain aggregate to persistence model', () => {
      const product = createTestProduct({
        nameEn: 'Organic Apple',
        nameAr: 'تفاح عضوي',
        price: 1000,
      });

      const persistence = ProductPersistenceMapper.toPersistence(product);

      expect(persistence.nameEn).toBe('Organic Apple');
      expect(persistence.nameAr).toBe('تفاح عضوي');
      expect(persistence.price).toBe(1000n);
      expect(persistence.id).toBe(product.id.toString());
    });
  });

  describe('toDomain', () => {
    it('should map persistence model to domain aggregate', () => {
      const now = new Date();
      const raw = {
        id: ProductId.create().toString(),
        sku: 'SKU123',
        slug: 'organic-apple',
        nameEn: 'Organic Apple',
        nameAr: 'تفاح عضوي',
        descriptionEn: 'Fresh organic apples',
        descriptionAr: 'تفاح عضوي طازج',
        unit: 'kg',
        price: 1000n,
        supplierId: SupplierId.create().toString(),
        currentStock: 50,
        minStock: 10,
        maxStock: 100,
        minOrderQty: 1,
        maxOrderQty: 99,
        orderStep: 1,
        defaultOrderQty: 1,
        seasonalFlag: false,
        isActive: true,
        isFeatured: true,
        images: [{ url: 'http://test.com', alt: 'test', isPrimary: true }],
        categoryId: faker.string.uuid(),
        tags: ['organic', 'fresh'],
        rating: 4.5,
        totalReviews: 10,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
        version: 1,
      };

      const domain = ProductPersistenceMapper.toDomain(raw);

      expect(domain?.id.toString()).toBe(raw.id);
      expect(domain?.nameEn).toBe('Organic Apple');
      expect(domain?.nameAr).toBe('تفاح عضوي');
      expect(domain?.price.cents).toBe(1000n);
      expect(domain?.stockLevel.getCurrent()).toBe(50);
    });
  });
});
