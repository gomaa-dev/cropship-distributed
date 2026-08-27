import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { ICategoryRepository } from '../../domain/contracts/category.repository.interface';
import { PRODUCT_REPO_TOKEN, CATEGORY_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { Product } from '../../domain/aggregates/product.aggregate';

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
    @Inject(CATEGORY_REPO_TOKEN) private readonly categoryRepo: ICategoryRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(
    name: string, description: string, skuValue: string, price: number,
    categoryId: string, images: string[], tags: string[]
  ): Promise<Product> {
    const category = await this.categoryRepo.findById(categoryId);
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    const product = Product.create(name, description, skuValue, price, categoryId, images, tags);
    await this.productRepo.save(product);
    for (const event of product.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Product', product.id, event.constructor.name, 'catalog-product-service', event
      );
    }
    return product;
  }
}

@Injectable()
export class UpdateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
    @Inject(CATEGORY_REPO_TOKEN) private readonly categoryRepo: ICategoryRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(
    id: string, name: string, description: string, price: number,
    categoryId: string, images: string[], tags: string[]
  ): Promise<Product> {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    
    if (categoryId !== product.getOriginalState().categoryId) {
      const category = await this.categoryRepo.findById(categoryId);
      if (!category) throw new NotFoundException('Category not found');
    }

    product.updateDetails(name, description, price, categoryId, images, tags);
    await this.productRepo.save(product);
    for (const event of product.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Product', product.id, event.constructor.name, 'catalog-product-service', event
      );
    }
    return product;
  }
}

@Injectable()
export class DeleteProductUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(id: string): Promise<void> {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    
    product.delete();
    await this.productRepo.save(product);
    for (const event of product.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Product', product.id, event.constructor.name, 'catalog-product-service', event
      );
    }
  }
}

@Injectable()
export class FindProductByIdUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
  ) {}

  async execute(id: string): Promise<Product> {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }
}

