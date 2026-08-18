import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';

import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { ClearCartCommand } from '../commands/clear-cart.command';

@Injectable()
export class ClearCartUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: ClearCartCommand): Promise<Cart> {
    const cartId = CartId.fromString(command.cartId);
    const cart = await this.cartRepository.findById(cartId);
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.clearItems();

    await this.cartRepository.save(cart);

    return cart;
  }
}


