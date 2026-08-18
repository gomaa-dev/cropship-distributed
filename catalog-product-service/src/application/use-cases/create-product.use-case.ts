import { Injectable } from '@nestjs/common';
import { ProductAggregate } from '../../domain/aggregates/product.aggregate';

@Injectable()
export class CreateProductUseCase {
  private readonly products = new Map<string, ProductAggregate>();

  async execute(command: {
    title: string;
    sku: string;
    priceAmount: number;
    stockQuantity: number;
  }): Promise<ProductAggregate> {
    const product = ProductAggregate.create({
      title: command.title,
      sku: command.sku,
      priceAmount: command.priceAmount,
      stockQuantity: command.stockQuantity,
    });

    this.products.set(product.id, product);
    return product;
  }

  async findById(id: string): Promise<ProductAggregate | null> {
    return this.products.get(id) || null;
  }
}
