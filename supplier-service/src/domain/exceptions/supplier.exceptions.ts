import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class SupplierDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class WholesalerAlreadyExistsException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.wholesaler_already_exists', metadata);
  }
}

export class FarmerAlreadyExistsException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.farmer_already_exists', metadata);
  }
}

export class InvalidBusinessNameException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.invalid_business_name', metadata);
  }
}

export class InvalidRatingException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.invalid_rating', metadata);
  }
}

export class InvalidTotalProductsException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.invalid_total_products', metadata);
  }
}

export class InvalidFarmSizeException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.invalid_farm_size', metadata);
  }
}

export class TypeImmutabilityViolationException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.type_immutability_violation', metadata);
  }
}

export class SupplierNotFoundException extends SupplierDomainException {
  constructor(id: string) {
    super('errors.supplier.supplier_not_found', { id });
  }
}

export class DuplicateUserIdException extends SupplierDomainException {
  constructor(userId: string) {
    super('errors.supplier.duplicate_user_id', { userId });
  }
}

export class UnsupportedSupplierTypeException extends SupplierDomainException {
  constructor(type: string) {
    super('errors.supplier.unsupported_supplier_type', { type });
  }
}

export class SupplierAuthorizationException extends SupplierDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.supplier.supplier_authorization', metadata);
  }
}

