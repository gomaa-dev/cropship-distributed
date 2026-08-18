import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { RestoreCartCommand } from '../commands/restore-cart.command';

@Injectable()
export class RestoreCartUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: RestoreCartCommand): Promise<Cart> {
    // We need to find the cart even if it's deleted.
    // Our current findById uses includeItems but might need to bypass the 'deletedAt: null' check if we had one.
    // Actually, CartRepository.findById uses findUnique which doesn't automatically filter by deletedAt 
    // unless we specified it in the where clause.
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.restore();

    await this.cartRepository.save(cart);

    return cart;
  }
}


