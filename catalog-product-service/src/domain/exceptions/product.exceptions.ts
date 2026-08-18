import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class ProductDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

/**
 * Product Not Found Exception
 * Thrown when a product cannot be found
 */
export class ProductNotFoundException extends ProductDomainException {
  constructor(id: string) {
    super('errors.product.product_not_found', { id });
  }
}

export class InvalidStockLevelException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_stock_level', metadata);
  }
}

export class InsufficientStockException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.insufficient_stock', metadata);
  }
}

export class MaxStockExceededException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.max_stock_exceeded', metadata);
  }
}

export class MinStockViolationException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.min_stock_violation', metadata);
  }
}

export class InvalidStockOperationException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_stock_operation', metadata);
  }
}

export class InvalidSkuException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_sku', metadata);
  }
}

export class InvalidRatingException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_rating', metadata);
  }
}

export class InvalidProductTagException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_product_tag', metadata);
  }
}

export class InvalidProductImageException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_product_image', metadata);
  }
}

export class InvalidProductNameException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_product_name', metadata);
  }
}

export class InvalidProductPriceException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_product_price', metadata);
  }
}

export class ProductMissingRatingException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.product_missing_rating', metadata);
  }
}

export class ProductUnitNotSpecifiedException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.product_unit_not_specified', metadata);
  }
}

export class PriceChangeExceededLimitException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.price_change_exceeded_limit', metadata);
  }
}

export class InvalidDiscountPercentageException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_discount_percentage', metadata);
  }
}

export class CreatedByRequiredException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.created_by_required', metadata);
  }
}

export class InvalidProductDeletionStateException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_product_deletion_state', metadata);
  }
}

export class ProductNotActiveException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.product_not_active', metadata);
  }
}

export class InvalidReviewCommentException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_review_comment', metadata);
  }
}

export class ZeroInventoryChangeException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.zero_inventory_change', metadata);
  }
}

export class InvalidQuantityRuleException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_quantity_rule', metadata);
  }
}

export class InvalidProductSearchFilterException extends ProductDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.product.invalid_product_search_filter', metadata);
  }
}

