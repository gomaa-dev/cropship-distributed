import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AddItemCommand } from '../../application/commands/add-item.command';
import { ClearCartCommand } from '../../application/commands/clear-cart.command';
import { CreateCartCommand } from '../../application/commands/create-cart.command';
import { ReactivateCartCommand } from '../../application/commands/reactivate-cart.command';
import { RemoveItemCommand } from '../../application/commands/remove-item.command';
import { RestoreCartCommand } from '../../application/commands/restore-cart.command';
import { SoftDeleteCartCommand } from '../../application/commands/soft-delete-cart.command';
import { UpdateItemQuantityCommand } from '../../application/commands/update-item-quantity.command';
import { CartDtoMapper } from '../../application/mappers/cart-dto.mapper';
import { CartQueryService } from '../../application/queries/cart.query-service';
import { AddItemUseCase } from '../../application/use-cases/add-item.usecase';
import { ClearCartUseCase } from '../../application/use-cases/clear-cart.usecase';
import { CreateCartUseCase } from '../../application/use-cases/create-cart.usecase';
import { DeleteCartUseCase } from '../../application/use-cases/delete-cart.usecase';
import { ReactivateCartUseCase } from '../../application/use-cases/reactivate-cart.usecase';
import { RemoveItemUseCase } from '../../application/use-cases/remove-item.usecase';
import { RestoreCartUseCase } from '../../application/use-cases/restore-cart.usecase';
import { UpdateItemQuantityUseCase } from '../../application/use-cases/update-item-quantity.usecase';
import { ActiveCartNotFoundException } from '../../domain/exceptions/cart.exceptions';
import { CartResponseDto } from '@shared/dtos/order/responses/cart.response.dto';
import {
  AddItemToCartRequestDto,
  CreateCartRequestDto,
  UpdateCartItemQuantityRequestDto,
} from '@shared/dtos/order/requests/cart.request.dto';

export interface CartUserPayload {
  userId: string;
}

export interface CartIdPayload {
  cartId: string;
}

export interface CartFindPayload {
  id: string;
}

export interface RemoveCartItemPayload {
  cartId: string;
  cartItemId: string;
}

export interface SoftDeleteCartPayload {
  cartId: string;
  deletedBy?: string;
  reason?: string;
}

@Controller()
export class CartGrpcController {
  constructor(
    private readonly createCartUseCase: CreateCartUseCase,
    private readonly addItemUseCase: AddItemUseCase,
    private readonly updateItemQuantityUseCase: UpdateItemQuantityUseCase,
    private readonly removeItemUseCase: RemoveItemUseCase,
    private readonly clearCartUseCase: ClearCartUseCase,
    private readonly reactivateCartUseCase: ReactivateCartUseCase,
    private readonly softDeleteCartUseCase: DeleteCartUseCase,
    private readonly restoreCartUseCase: RestoreCartUseCase,
    private readonly cartQueryService: CartQueryService,
  ) {}

  @GrpcMethod('OrderService', 'CreateCart')
  async create(data: CreateCartRequestDto): Promise<CartResponseDto> {
    const command: CreateCartCommand = {
      customerId: data.customerId,
      userId: data.userId,
    };
    const cart = await this.createCartUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'GetActiveCart')
  async getActiveCart(data: CartUserPayload): Promise<CartResponseDto> {
    const cart = await this.cartQueryService.getActiveCartByUserId(data.userId);
    if (!cart) {
      throw new ActiveCartNotFoundException(`User: ${data.userId}`);
    }
    return cart;
  }

  @GrpcMethod('OrderService', 'FindCartById')
  async findById(data: CartFindPayload): Promise<CartResponseDto> {
    const cart = await this.cartQueryService.getCartById(data.id);
    if (!cart) {
      throw new Error(`Cart not found: ${data.id}`);
    }
    return cart;
  }

  @GrpcMethod('OrderService', 'CartAddItem')
  async addItem(data: AddItemToCartRequestDto): Promise<CartResponseDto> {
    const command: AddItemCommand = {
      cartId: data.cartId,
      productId: data.productId,
      quantity: data.quantity,
    };
    const cart = await this.addItemUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'CartUpdateItemQuantity')
  async updateItemQuantity(data: UpdateCartItemQuantityRequestDto): Promise<CartResponseDto> {
    const command: UpdateItemQuantityCommand = {
      cartId: data.cartId,
      cartItemId: data.cartItemId,
      quantity: data.quantity,
    };
    const cart = await this.updateItemQuantityUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'CartRemoveItem')
  async removeItem(data: RemoveCartItemPayload): Promise<CartResponseDto> {
    const command: RemoveItemCommand = {
      cartId: data.cartId,
      cartItemId: data.cartItemId,
    };
    const cart = await this.removeItemUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'ClearCart')
  async clearCart(data: CartIdPayload): Promise<CartResponseDto> {
    const command: ClearCartCommand = {
      cartId: data.cartId,
    };
    const cart = await this.clearCartUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'CartReactivate')
  async reactivate(data: CartIdPayload): Promise<CartResponseDto> {
    const command: ReactivateCartCommand = {
      cartId: data.cartId,
    };
    const cart = await this.reactivateCartUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'CartSoftDelete')
  async softDelete(data: SoftDeleteCartPayload): Promise<CartResponseDto> {
    const command: SoftDeleteCartCommand = {
      cartId: data.cartId,
      deletedBy: data.deletedBy || 'system',
      reason: data.reason,
    };
    const cart = await this.softDeleteCartUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }

  @GrpcMethod('OrderService', 'CartRestore')
  async restore(data: CartIdPayload): Promise<CartResponseDto> {
    const command: RestoreCartCommand = {
      cartId: data.cartId,
    };
    const cart = await this.restoreCartUseCase.execute(command);
    return CartDtoMapper.toResponseDto(cart);
  }
}
