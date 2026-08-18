import { Injectable } from '@nestjs/common';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { ProductNotFoundException } from '../../domain/exceptions/product.exceptions';
import { Product } from '../../domain/aggregates/product.aggregate';

/**
 * Find Product By ID Use Case
 * Retrieves a product by its unique identifier
 */
@Injectable()
export class FindProductByIdUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  /**
   * Executes find by ID operation
   * @param id - Product ID
   * @returns Promise<Product> - Found product
   * @throws ProductNotFoundException if product not found
   */
  async execute(id: ProductId): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new ProductNotFoundException(id.toString());
    }

    return product;
  }
}


