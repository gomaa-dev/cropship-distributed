import { Injectable } from '@nestjs/common';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { ICartRepository } from '../../domain/contracts/cart.repository.interface';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { Cart } from '../../domain/aggregates/cart.aggregate';

/**
 * Find Cart By ID Use Case
 * Retrieves a cart by its unique identifier
 */
@Injectable()
export class FindCartByIdUseCase {
  constructor(private readonly cartRepository: ICartRepository) {}

  /**
   * Executes find by ID operation
   * @param id - Cart ID
   * @returns Promise<Cart> - Found cart
   * @throws CartNotFoundException if cart not found
   */
  async execute(id: string): Promise<Cart> {
    const cart = await this.cartRepository.findById(CartId.fromString(id));

    if (!cart) {
      throw new CartNotFoundException(id);
    }

    return cart;
  }
}


