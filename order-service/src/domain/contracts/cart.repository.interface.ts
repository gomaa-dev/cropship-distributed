import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { CartId } from '@order/domain/value-objects/cart-id.vo';
import { Cart } from '../aggregates/cart.aggregate';

/**
 * Cart Repository Abstract Class (Port)
 * Defines the contract for cart data access operations
 * Implementation will be in the infrastructure layer
 *
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class ICartRepository {
  abstract save(cart: Cart): Promise<void>;
  abstract findById(id: CartId): Promise<Cart | null>;
  abstract findActiveByCustomerId(customerId: CustomerId): Promise<Cart | null>;
  abstract findByCustomerId(customerId: CustomerId): Promise<Cart[]>;
}


