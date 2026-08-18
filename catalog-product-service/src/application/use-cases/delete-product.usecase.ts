import { Injectable } from '@nestjs/common';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { ProductNotFoundException } from '../../domain/exceptions/product.exceptions';
import { DeleteProductCommand } from '../commands/delete-product.command';

@Injectable()
export class DeleteProductUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(command: DeleteProductCommand): Promise<void> {
    const productId = ProductId.fromString(command.id);
    const product = await this.productRepository.findById(productId);

    if (!product) {
      throw new ProductNotFoundException(command.id);
    }

    product.softDelete(command.deletedBy);

    await this.productRepository.save(product);
  }
}


