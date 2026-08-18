import { CartResponseDto } from './cart-dtos';
import { CreateCartRequestDto } from '../dtos/create-cart.request.dto';

/**
 * Cart API Abstract Class
 * Public API contract for Cart module
 * Exported to other modules for cross-module communication
 *
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class ICartAPI {
  abstract findById(id: string): Promise<CartResponseDto | null>;
  abstract create(data: CreateCartRequestDto): Promise<CartResponseDto>;
  abstract markAsConverted(cartId: string, orderId: string): Promise<void>;
  abstract addItem(cartId: string, productId: string, quantity: number): Promise<CartResponseDto>;
  abstract clear(cartId: string): Promise<CartResponseDto>;
}
