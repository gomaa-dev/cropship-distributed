import { Injectable } from '@nestjs/common';

import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { IProductRepository } from '../../domain/contracts/product.repository.interface';
import { ProductNotFoundException } from '../../domain/exceptions/product.exceptions';
import { SKU } from '../../domain/aggregates/value-objects/sku-vo';
import { UpdateProductCommand } from '../commands/update-product.command';

@Injectable()
export class UpdateProductUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(command: UpdateProductCommand): Promise<void> {
    const product = await this.productRepository.findById(ProductId.fromString(command.id as any));

    if (!product) {
      throw new ProductNotFoundException(command.id);
    }

    if (command.nameEn || command.nameAr) {
      product.updateName(
        command.nameEn ?? product.nameEn,
        command.nameAr ?? product.nameAr,
      );
    }

    if (command.descriptionEn !== undefined || command.descriptionAr !== undefined) {
      product.updateDescription(
        command.descriptionEn ?? product.descriptionEn ?? '',
        command.descriptionAr ?? product.descriptionAr ?? '',
      );
    }

    if (command.sku) {
      product.updateSKU(SKU.create(command.sku));
    }

    if (command.categoryId !== undefined) {
      product.updateCategory(command.categoryId);
    }

    const priceChanged = command.price !== undefined && BigInt(command.price) !== product.priceAmount;
    const priceUnitChanged = command.priceUnit !== undefined && command.priceUnit !== product.priceUnit;

    if (priceChanged || priceUnitChanged) {
      product.updatePrice(command.price, command.priceUnit, command.changedBy);
    }

    if (command.specifications !== undefined) {
      product.updateSpecifications(command.specifications);
    }

    if (command.isActive !== undefined) {
      if (command.isActive) {
        product.activate();
      } else {
        product.deactivate();
      }
    }

    await this.productRepository.save(product);
  }
}




