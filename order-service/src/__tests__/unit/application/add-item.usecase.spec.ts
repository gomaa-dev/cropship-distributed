import { Test, TestingModule } from '@nestjs/testing';
import { AddItemUseCase } from '../../../application/use-cases/add-item.usecase';
import { ICartRepository } from '../../../domain/contracts/cart-repository.interface';
import { IProductAPI } from '@modules/product/shared';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';
import { CartId } from '@shared/domain/value-object/cart-id.vo';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { Cart } from '../../../domain/models/cart.aggregate';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';

describe('AddItemUseCase (Unit - Concurrency & Snapshotting)', () => {
  let useCase: AddItemUseCase;
  let cartRepo: jest.Mocked<ICartRepository>;
  let productApi: jest.Mocked<IProductAPI>;

  beforeEach(async () => {
    cartRepo = {
      findById: jest.fn(),
      save: jest.fn(),
    } as any;

    productApi = {
      findById: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AddItemUseCase,
        { provide: ICartRepository, useValue: cartRepo },
        { provide: IProductAPI, useValue: productApi },
      ],
    }).compile();

    useCase = module.get<AddItemUseCase>(AddItemUseCase);
  });

  it('should preserve snapshotted prices during concurrency retries', async () => {
    const cartId = CartId.create();
    const productId = ProductId.create();
    const customerId = CustomerId.create();

    const mockProduct: any = {
      id: productId.toString(),
      nameEn: 'Test Product',
      nameAr: 'منتج تجريبي',
      slug: 'test-product',
      unit: 'kg',
      priceUnit: 1,
      price: 1000,
      discountedPrice: 800,
      isActive: true,
      stock: { current: 100 },
      quantity: { max: 10 },
      // Missing fields for DTO
      descriptionEn: 'desc',
      descriptionAr: 'وصف',
      sku: 'sku-1',
      seasonalFlag: false,
      isFeatured: false,
      rating: 5,
      totalReviews: 0,
      supplierId: 'sup-1',
      categoryId: 'cat-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const mockCart = Cart.create(customerId);
    (mockCart as any)._props.id = cartId;

    productApi.findById.mockResolvedValue(mockProduct);
    cartRepo.findById.mockResolvedValue(mockCart);

    cartRepo.save
      .mockRejectedValueOnce(new ConcurrencyException('Conflict'))
      .mockResolvedValueOnce(undefined);

    const command = {
      cartId: cartId.toString(),
      productId: productId.toString(),
      quantity: 1,
    };

    const result = await useCase.execute(command);

    expect(productApi.findById).toHaveBeenCalledTimes(1);
    expect(cartRepo.findById).toHaveBeenCalledTimes(2);
    expect(cartRepo.save).toHaveBeenCalledTimes(2);

    const addedItem = result.items[0];
    expect(addedItem.getUnitPrice().cents).toBe(800n);
    expect(addedItem.getOriginalUnitPrice()?.cents).toBe(1000n);
  });

  it('should use base price when no discount is active', async () => {
    const cartId = CartId.create();
    const productId = ProductId.create();
    const customerId = CustomerId.create();

    const mockProduct: any = {
      id: productId.toString(),
      nameEn: 'Full Price Product',
      nameAr: 'منتج بسعر كامل',
      slug: 'full-price',
      unit: 'kg',
      priceUnit: 1,
      price: 1500,
      discountedPrice: null,
      isActive: true,
      stock: { current: 100 },
      quantity: { max: 10 },
      descriptionEn: 'desc',
      descriptionAr: 'وصف',
      sku: 'sku-2',
      seasonalFlag: false,
      isFeatured: false,
      rating: 5,
      totalReviews: 0,
      supplierId: 'sup-1',
      categoryId: 'cat-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const mockCart = Cart.create(customerId);
    (mockCart as any)._props.id = cartId;

    productApi.findById.mockResolvedValue(mockProduct);
    cartRepo.findById.mockResolvedValue(mockCart);
    cartRepo.save.mockResolvedValue(undefined);

    const command = {
      cartId: cartId.toString(),
      productId: productId.toString(),
      quantity: 1,
    };

    const result = await useCase.execute(command);

    const addedItem = result.items[0];
    expect(addedItem.getUnitPrice().cents).toBe(1500n);
    expect(addedItem.getOriginalUnitPrice()).toBeNull();
  });
});
