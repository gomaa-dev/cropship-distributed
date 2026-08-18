import { Injectable } from '@nestjs/common';
import { CartResponseDto, CreateCartRequestDto, ICartAPI } from '@shared/contracts/cart';

import { CartDtoMapper } from '../mappers/cart-dto.mapper';
import { CartQueryService } from '../queries/cart.query-service';
import { CreateCartUseCase } from '../use-cases/create-cart.usecase';
import { MarkCartConvertedUseCase } from '../use-cases/mark-cart-converted.usecase';
import { AddItemUseCase } from '../use-cases/add-item.usecase';
import { ClearCartUseCase } from '../use-cases/clear-cart.usecase';

/**
 * Cart API Implementation
 * Implements the public API contract for the Cart module
 * This is the facade that other modules use to interact with this module
 */
@Injectable()
export class CartAPI implements ICartAPI {
  constructor(
    private readonly createCartUseCase: CreateCartUseCase,
    private readonly cartQueryService: CartQueryService,
    private readonly markCartConvertedUseCase: MarkCartConvertedUseCase,
    private readonly addItemUseCase: AddItemUseCase,
    private readonly clearCartUseCase: ClearCartUseCase,
  ) {}

  async findById(id: string): Promise<CartResponseDto | null> {
    return this.cartQueryService.getCartById(id);
  }

  async create(data: CreateCartRequestDto): Promise<CartResponseDto> {
    const cart = await this.createCartUseCase.execute(data);
    return CartDtoMapper.toResponseDto(cart);
  }

  async markAsConverted(cartId: string, orderId: string): Promise<void> {
    await this.markCartConvertedUseCase.execute({
      cartId,
      orderId,
    });
  }

  async addItem(cartId: string, productId: string, quantity: number): Promise<CartResponseDto> {
    const cart = await this.addItemUseCase.execute({
      cartId,
      productId,
      quantity,
    });
    return CartDtoMapper.toResponseDto(cart);
  }

  async clear(cartId: string): Promise<CartResponseDto> {
    const cart = await this.clearCartUseCase.execute({ cartId });
    return CartDtoMapper.toResponseDto(cart);
  }
}

