import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { MarkAbandonedCommand } from '../commands/mark-abandoned.command';

@Injectable()
export class AbandonCartUsecase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: MarkAbandonedCommand): Promise<Cart> {
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.markAsAbandoned();

    await this.cartRepository.save(cart);

    return cart;
  }
}


