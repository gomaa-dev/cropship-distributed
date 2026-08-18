import { Injectable, Logger } from '@nestjs/common';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { AddItemCommand } from '../commands/add-item.command';
import { Quantity } from '../../domain/aggregates/value-objects/quantity.vo';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { 
  CartNotFoundException, 
  InsufficientStockException,
  InactiveProductException,
  ProductNotFoundException
} from '../../domain/exceptions/cart.exceptions';
import { IProductAPI } from '@shared/contracts/product';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';

@Injectable()
export class AddItemUseCase {
  private readonly logger = new Logger(AddItemUseCase.name);
  private readonly MAX_RETRIES = 3;

  constructor(
    private readonly cartRepository: ICartRepository,
    private readonly productApi: IProductAPI,
  ) {}

  async execute(command: AddItemCommand): Promise<Cart> {
    // 1. Fetch Product Info ONCE outside the loop - it doesn't change during retries
    const productId = ProductId.fromString(command.productId);
    const product = await this.productApi.findById(productId);
    if (!product) {
      throw new ProductNotFoundException(command.productId);
    }

    let attempt = 0;

    while (true) {
      try {
        return await this.performAdd(command, product);
      } catch (error: unknown) {
        if (error instanceof ConcurrencyException && attempt < this.MAX_RETRIES) {
          attempt++;
          const delay = Math.pow(2, attempt) * 100 + Math.random() * 50;
          this.logger.warn({ cartId: command.cartId, attempt, MAX_RETRIES: this.MAX_RETRIES }, `Concurrency conflict in AddItemUseCase for cart ${command.cartId}. Retrying attempt ${attempt}/${this.MAX_RETRIES} after ${Math.round(delay)}ms...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
        throw error;
      }
    }
  }

  private async performAdd(command: AddItemCommand, product: any): Promise<Cart> {
    // 1. Load Cart Aggregate - MUST be inside the loop to get fresh version
    const cartId = CartId.fromString(command.cartId);
    const cart = await this.cartRepository.findById(cartId);
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    // 2. Validate Product Status
    if (!product.isActive) {
      throw new InactiveProductException(product.id);
    }

    // 3. Validate Stock
    if (command.quantity > product.stock.current) {
      throw new InsufficientStockException(
        product.id,
        command.quantity,
        product.stock.current
      );
    }

    // 4. Domain logic
    const basePriceCents = BigInt(product.price);
    const discountedPriceCents = product.discountedPrice !== null ? BigInt(product.discountedPrice) : null;

    const unitPrice = Money.fromCents(discountedPriceCents ?? basePriceCents, 'EGP');
    const originalUnitPrice = discountedPriceCents !== null ? Money.fromCents(basePriceCents, 'EGP') : null;

    // Extract image URL and ensure CDN prefix
    let imageUrl = product.images?.main || null;
    if (imageUrl && imageUrl.startsWith('/')) {
      const filename = imageUrl.split('/').pop();
      imageUrl = `https://cdn.cropship.com/products/${filename}`;
    }

    cart.addItem({
      productId: ProductId.fromString(product.id),
      productNameEn: product.nameEn,
      productNameAr: product.nameAr,
      unit: product.unit,
      priceUnit: product.priceUnit,
      quantity: Quantity.fromNumber(command.quantity),
      unitPrice: unitPrice,
      originalUnitPrice: originalUnitPrice,
      imageUrl,
      minQuantity: product.quantity.min,
      maxQuantity: product.quantity.max,
      stepQuantity: product.quantity.step,
    });

    // 5. Save Aggregate (Persists and publishes events)
    await this.cartRepository.save(cart);

    return cart;
  }
}


