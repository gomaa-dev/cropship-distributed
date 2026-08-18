import { Injectable } from '@nestjs/common';

import {
  CartNotFoundException,
  CustomerNotFoundException,
} from '../../domain/exceptions/cart.exceptions';

import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { CartResponseDto } from '../../../shared/api/cart-dtos';
import { ICartRepository } from '../../domain/contracts/cart-repository.interface';
import { IProductAPI, ProductDTO } from '@shared/contracts/product';
import { CartDtoMapper } from '../mappers/cart-dto.mapper';
import { ICustomerApi } from '@shared/contracts/customer/api/customer-api.interface';
import { Cart } from '../../domain/aggregates/cart.aggregate';

@Injectable()
export class CartQueryService {
  constructor(
    private readonly cartRepository: ICartRepository,
    private readonly productApi: IProductAPI,
    private readonly customerApi: ICustomerApi,
  ) {}

  async getCartById(id: string): Promise<CartResponseDto> {
    const cart = await this.cartRepository.findById(CartId.fromString(id));
    if (!cart) {
      throw new CartNotFoundException(id);
    }

    return CartDtoMapper.toResponseDto(cart);
  }

  async getActiveCartByCustomerId(customerId: string): Promise<CartResponseDto | null> {
    const cart = await this.cartRepository.findActiveByCustomerId(CustomerId.fromString(customerId));
    if (!cart) return null;

    return CartDtoMapper.toResponseDto(cart);
  }

  async getActiveCartByUserId(userId: string): Promise<CartResponseDto | null> {
    const customer = await this.customerApi.findByUserId(userId);
    if (!customer) {
      throw new CustomerNotFoundException(userId);
    }

    return this.getActiveCartByCustomerId(customer.customerId);
  }

  async getCustomerCarts(customerId: string): Promise<CartResponseDto[]> {
    const carts = await this.cartRepository.findByCustomerId(CustomerId.fromString(customerId));
    return carts.map((cart) => CartDtoMapper.toResponseDto(cart));
  }
}


