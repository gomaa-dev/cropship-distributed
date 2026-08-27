import { CreateProductUseCase } from '../../../application/use-cases/create-product.usecase';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { Product } from '../../../domain/models/product.aggregate';
import { IProductRepository } from '../../../domain/contracts/product-repository.interface';
import { SupplierId } from '@shared/domain/value-object/supplier-id.vo';

class MockProductRepository extends MockRepository<Product> implements IProductRepository {
  async create(product: Product): Promise<Product> {
    await this.save(product);
    return product;
  }
  // MockRepository.save and findById match the interface
}

describe('CreateProductUseCase', () => {
  let useCase: CreateProductUseCase;
  let productRepo: MockProductRepository;

  beforeEach(() => {
    productRepo = new MockProductRepository();
    useCase = new CreateProductUseCase(productRepo as any);
  });

  const validCommand = {
    sku: 'SKU-123',
    nameEn: 'Test Product',
    nameAr: 'تجربة منتج',
    descriptionEn: 'A test product description',
    descriptionAr: 'وصف منتج تجريبي',
    unit: 'kg',
    price: 1000, // $10.00
    supplierId: SupplierId.create().toString(),
    initialStock: 100,
    categoryId: 'Test Category',
    tags: ['test', 'product'],
  };

  it('should create a product successfully', async () => {
    // Act
    const product = await useCase.execute(validCommand as any);

    // Assert
    expect(product).toBeDefined();
    expect(product.nameEn).toBe(validCommand.nameEn);
    expect(product.nameAr).toBe(validCommand.nameAr);
    expect(Number(product.price.cents)).toBe(validCommand.price);
    
    const savedProduct = await productRepo.findById(product.id.toString());
    expect(savedProduct).toBeDefined();
    expect(savedProduct?.sku?.getValue()).toBe(validCommand.sku);
  });

  it('should throw error if product validation fails', async () => {
    const invalidCommand = { ...validCommand, nameEn: '' };
    await expect(useCase.execute(invalidCommand as any)).rejects.toThrow();
  });
});
