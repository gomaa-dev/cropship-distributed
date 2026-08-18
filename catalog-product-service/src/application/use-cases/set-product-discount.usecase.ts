import { Injectable } from '@nestjs/common';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { ProductNotFoundException } from '../../domain/exceptions/product.exceptions';
import { SetProductDiscountCommand } from '../commands/set-product-discount.command';

@Injectable()
export class SetProductDiscountUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(command: SetProductDiscountCommand): Promise<void> {
    const product = await this.productRepository.findById(ProductId.fromString(command.productId));

    if (!product) {
      throw new ProductNotFoundException(command.productId);
    }

    product.setDiscount(
      command.discountType,
      BigInt(command.discountValue),
      command.startsAt ?? null,
      command.endsAt ?? null,
      command.adminId,
    );

    await this.productRepository.save(product);
  }
}


