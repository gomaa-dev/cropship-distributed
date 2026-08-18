import { Injectable } from '@nestjs/common';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { ProductNotFoundException } from '../../domain/exceptions/product.exceptions';
import { RemoveProductDiscountCommand } from '../commands/remove-product-discount.command';

@Injectable()
export class RemoveProductDiscountUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(command: RemoveProductDiscountCommand): Promise<void> {
    const product = await this.productRepository.findById(ProductId.fromString(command.productId));

    if (!product) {
      throw new ProductNotFoundException(command.productId);
    }

    product.removeDiscount(command.adminId);

    await this.productRepository.save(product);
  }
}


