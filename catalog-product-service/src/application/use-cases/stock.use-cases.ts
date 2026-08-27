import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { PRODUCT_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '@shared/infra/outbox/outbox.service';

@Injectable()
export class ReserveStockUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(id: string, qty: number, orderId: string, createdBy: string): Promise<void> {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException('Product not found');

    product.reserveStock(qty, orderId, createdBy);
    await this.productRepo.save(product);
    for (const event of product.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Product', product.id, event.constructor.name, 'catalog-product-service', event
      );
    }
  }
}

@Injectable()
export class ReleaseStockUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(id: string, qty: number, orderId: string, createdBy: string): Promise<void> {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException('Product not found');

    product.releaseStock(qty, orderId, createdBy);
    await this.productRepo.save(product);
    for (const event of product.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Product', product.id, event.constructor.name, 'catalog-product-service', event
      );
    }
  }
}

@Injectable()
export class AdjustStockUseCase {
  constructor(
    @Inject(PRODUCT_REPO_TOKEN) private readonly productRepo: IProductRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(id: string, qty: number, reason: string, createdBy: string, notes?: string): Promise<void> {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException('Product not found');

    product.adjustStock(qty, reason, createdBy, notes);
    await this.productRepo.save(product);
    for (const event of product.pullEvents()) {
      await this.outboxService.saveEvent(
        null, 'Product', product.id, event.constructor.name, 'catalog-product-service', event
      );
    }
  }
}

