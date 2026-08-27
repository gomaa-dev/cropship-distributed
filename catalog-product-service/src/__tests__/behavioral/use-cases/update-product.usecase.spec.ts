import { UpdateProductUseCase } from '../../../application/use-cases/update-product.usecase';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { Product } from '../../../domain/models/product.aggregate';
import { IProductRepository } from '../../../domain/contracts/product-repository.interface';
import { SupplierId } from '@shared/domain/value-object/supplier-id.vo';
import { ProductNotFoundException } from '../../../domain/exceptions/product.exceptions';

import { ProductNameUpdatedEvent } from '../../../domain/events/product-name-updated-event';
import { ProductPriceUpdatedEvent } from '../../../domain/events/product-price-updated-event';
import '@shared/testing/utils/expect-domain-event';

class MockProductRepository extends MockRepository<Product> implements IProductRepository {
  async create(product: Product): Promise<Product> {
    await this.save(product);
    return product;
  }
}

describe('UpdateProductUseCase', () => {
  let useCase: UpdateProductUseCase;
  let productRepo: MockProductRepository;

  beforeEach(() => {
    productRepo = new MockProductRepository();
    useCase = new UpdateProductUseCase(productRepo as any);
  });

  const setupProduct = async () => {
    const product = Product.create({
      sku: 'SKU-123',
      nameEn: 'Original Name',
      nameAr: 'الاسم الأصلي',
      unit: 'kg',
      price: 1000,
      supplierId: SupplierId.create().toString(),
    } as any);
    await productRepo.save(product);
    return product;
  };

  it('should update product successfully', async () => {
    // Arrange
    const product = await setupProduct();
    const command = {
      id: product.id.toString(),
      nameEn: 'New Name',
      nameAr: 'اسم جديد',
      price: 15, // $15.00
      changedBy: 'admin-1',
    };

    // Act
    await useCase.execute(command);

    // Assert
    const savedProduct = await productRepo.findById(product.id.toString());
    expect(savedProduct?.nameEn).toBe('New Name');
    expect(savedProduct?.nameAr).toBe('اسم جديد');
    expect(Number(savedProduct?.price.cents)).toBe(1500);
    
    // Verify event
    expect(savedProduct).toHaveEmittedEvent(ProductNameUpdatedEvent);
    expect(savedProduct).toHaveEmittedEvent(ProductPriceUpdatedEvent);
  });

  it('should throw NotFoundException if product does not exist', async () => {
    // Act & Assert
    await expect(useCase.execute({
      id: 'non-existent',
      nameEn: 'New Name',
      changedBy: 'admin-1',
    }))
      .rejects.toThrow(ProductNotFoundException);
  });
});
