import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';

export interface MarkCartConvertedCommand {
  cartId: string;
  orderId: string;
}

@Injectable()
export class MarkCartConvertedUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  async execute(command: MarkCartConvertedCommand): Promise<void> {
    const cart = await this.cartRepository.findById(CartId.fromString(command.cartId));
    if (!cart) {
      throw new CartNotFoundException(command.cartId);
    }

    cart.markAsConverted(command.orderId);

    await this.cartRepository.save(cart);
  }
}


