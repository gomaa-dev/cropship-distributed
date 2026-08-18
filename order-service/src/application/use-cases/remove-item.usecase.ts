import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { CartItemId } from '@order/domain/value-objects/cart-item-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { RemoveItemCommand } from '../commands/remove-item.command';

@Injectable()
export class RemoveItemUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: RemoveItemCommand): Promise<Cart> {
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.removeItem(CartItemId.fromString(command.cartItemId));

    await this.cartRepository.save(cart);

    return cart;
  }
}


