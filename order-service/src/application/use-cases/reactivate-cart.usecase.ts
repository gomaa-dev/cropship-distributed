import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { ReactivateCartCommand } from '../commands/reactivate-cart.command';

@Injectable()
export class ReactivateCartUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: ReactivateCartCommand): Promise<Cart> {
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.reactivate();

    await this.cartRepository.save(cart);

    return cart;
  }
}


