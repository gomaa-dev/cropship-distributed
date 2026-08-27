import { Injectable } from '@nestjs/common';
import { ICartAPI } from '@shared/contracts/cart/api/cart-api.interface';
import { CartResponseDto } from '@shared/contracts/cart/api/cart-dtos';
import { OrderDomainException } from '../../domain/exceptions/order.exceptions';
import { CartNotFoundException } from '../../domain/exceptions/cart.exceptions';

export class CartOwnershipException extends OrderDomainException {
  constructor(cartId: string, customerId: string) {
    super(`Cart ${cartId} does not belong to customer ${customerId}`);
  }
}

@Injectable()
export class CartOwnershipPolicy {
  constructor(private readonly cartApi: ICartAPI) {}

  async validate(customerId: string, cartId: string): Promise<CartResponseDto> {
    const cart = await this.cartApi.findById(cartId);
    
    if (!cart) {
      throw new CartNotFoundException(cartId);
    }

    if (cart.customerId !== customerId) {
      throw new CartOwnershipException(cartId, customerId);
    }

    return cart;
  }
}




