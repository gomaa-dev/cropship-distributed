import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class CartDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

/**
 * Cart Not Found Exception
 * Thrown when a cart cannot be found
 */
export class CartNotFoundException extends CartDomainException {
  constructor(cartId: string) {
    super('errors.cart.cart_not_found', { cartId });
  }
}

export class ActiveCartNotFoundException extends CartDomainException {
  constructor(customerId: string) {
    super('errors.cart.active_cart_not_found', { customerId });
  }
}

export class ActiveCartAlreadyExistsException extends CartDomainException {
  constructor(customerId: string) {
    super('errors.cart.active_cart_already_exists', { customerId });
  }
}

export class CustomerNotFoundException extends CartDomainException {
  constructor(userId: string) {
    super('errors.cart.customer_not_found', { userId });
  }
}

export class InvalidQuantityException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.invalid_quantity', { internalMessage: message });
  }
}

export class QuantityExceededException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.quantity_exceeded', { internalMessage: message });
  }
}

export class CannotSubtractQuantityException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.cannot_subtract_quantity', { internalMessage: message });
  }
}

export class EmptyArrayOperationException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.empty_array_operation', { internalMessage: message });
  }
}

export class CartMaxItemsExceededException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.cart_max_items_exceeded', { internalMessage: message });
  }
}

export class CartInvalidStateException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.cart_invalid_state', { internalMessage: message });
  }
}

export class InvalidCurrencyException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.invalid_currency', { internalMessage: message });
  }
}

export class InvalidTotalException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.invalid_total', { internalMessage: message });
  }
}

export class CartItemNotFoundException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.cart_item_not_found', { internalMessage: message });
  }
}

export class InsufficientStockException extends CartDomainException {
  constructor(productId: string, requested: number, available: number) {
    super('errors.cart.insufficient_stock', { productId, requested, available });
  }
}

export class InactiveProductException extends CartDomainException {
  constructor(productId: string) {
    super('errors.cart.inactive_product', { productId });
  }
}

export class ProductNotFoundException extends CartDomainException {
  constructor(productId: string) {
    super('errors.cart.product_not_found', { productId });
  }
}

export class DeletedByNotSpecifiedException extends CartDomainException {
  constructor(message: string) {
    super('errors.cart.deleted_by_not_specified', { internalMessage: message });
  }
}

