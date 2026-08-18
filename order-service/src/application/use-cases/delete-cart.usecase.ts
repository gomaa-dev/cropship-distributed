import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { SoftDeleteCartCommand } from '../commands/soft-delete-cart.command';

@Injectable()
export class DeleteCartUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: SoftDeleteCartCommand): Promise<Cart> {
    // Note: findById should probably be updated to include deleted carts
    // if we want to support operations on them, but usually for delete we find existing.
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.softDelete(command.deletedBy);

    await this.cartRepository.save(cart);

    return cart;
  }
}


