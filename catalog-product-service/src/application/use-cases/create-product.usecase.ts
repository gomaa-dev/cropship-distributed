import { Injectable } from '@nestjs/common';

import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { Product } from '../../domain/aggregates/product.aggregate';
import { CreateProductCommand } from '../commands/create-product.command';

/**
 * Create Product Use Case
 * Handles product creation business logic
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class CreateProductUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  /**
   * Executes product creation
   * @param input - Creation input data
   * @returns Promise<Product> - Created product
   * @throws Error if validation fails
   */
  async execute(input: CreateProductCommand): Promise<Product> {
    // Step 1: Validate business rules (before creating entity)
    // Step 2: Create domain entity (handles normalization and validation internally)
    const product = Product.create({
      ...input,
    });

    // Step 3: Persist domain entity
    await this.productRepository.save(product);

    // Step 4: Return created product
    return product;
  }
}


