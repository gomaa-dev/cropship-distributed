import { Injectable } from '@nestjs/common';

import { IProductAPI } from '../../../../../modules/product/shared';
import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { CartItemId } from '@order/domain/value-objects/cart-item-id.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import {
  CartItemNotFoundException,
  CartNotFoundException,
  InactiveProductException,
  InsufficientStockException,
  QuantityExceededException,
} from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { Quantity } from '../../domain/aggregates/value-objects/quantity.vo';
import { UpdateItemQuantityCommand } from '../commands/update-item-quantity.command';

@Injectable()
export class UpdateItemQuantityUseCase {
  constructor(
    private readonly cartRepository: ICartRepository,
    private readonly productApi: IProductAPI,
  ) {}

  async execute(command: UpdateItemQuantityCommand): Promise<Cart> {
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    const cartItemId = CartItemId.fromString(command.cartItemId);
    const item = cart.items.find((i) => i.getId().equals(cartItemId));
    if (!item) {
      throw new CartItemNotFoundException(`Item ${command.cartItemId} not found in cart`);
    }

    const productId = item.getProductId();

    // Fetch Product Info to check stock and limits
    const product = await this.productApi.findById(productId);
    if (!product) {
      throw new Error(`Product with ID ${productId.toString()} not found`);
    }

    if (!product.isActive) {
      throw new InactiveProductException(product.id);
    }

    // Validate Stock
    if (command.quantity > product.stock.current) {
      throw new InsufficientStockException(
        product.id,
        command.quantity,
        product.stock.current,
      );
    }

    // Validate Product Max Limit
    if (product.quantity.max && command.quantity > product.quantity.max) {
      throw new QuantityExceededException(
        `Cannot set quantity. Maximum allowed for this product is ${product.quantity.max}`,
      );
    }

    cart.updateItemQuantity(
      cartItemId,
      Quantity.fromNumber(command.quantity),
    );

    await this.cartRepository.save(cart);

    return cart;
  }
}


