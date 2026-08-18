import { Injectable } from '@nestjs/common';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';

import { IProductRepository } from '../../../domain/contracts/product-repository.interface';
import { Product, ProductProps } from '../../../domain/aggregates/product.aggregate';
import {
  ProductPersistenceMapper,
  ProductPersistenceProps,
} from '../mappers/product-persistence.mapper';
import { ProductPersistenceStrategy } from '../mappers/product-persistence.strategy';

@Injectable()
export class ProductRepository
  extends BaseRepository<Product, ProductProps, ProductPersistenceProps, ProductPersistenceStrategy>
  implements IProductRepository
{
  constructor(prisma: PrismaService, strategy: ProductPersistenceStrategy) {
    super(prisma, strategy, 'productEntity');
  }

  protected trackState(product: Product): void {
    const persistenceProps = ProductPersistenceMapper.toPersistence(product);
    this.snapshots.set(product, persistenceProps);
  }

  /**
   * Loads a product by its unique ID.
   */
  async findById(id: ProductId): Promise<Product | null> {
    const productEntity = await this.prisma.productEntity.findUnique({
      where: { id: id.toString() },
    });

    if (!productEntity) {
      return null;
    }

    const product = ProductPersistenceMapper.toDomain(productEntity);
    if (product) {
      this.trackState(product);
    }
    return product;
  }

  /**
   * Updates an existing product in the database.
   * Uses optimistic concurrency control via version check.
   */
  override async save(product: Product): Promise<void> {
    await super.save(product);
  }
}

