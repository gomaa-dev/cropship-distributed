import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class SearchDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class ProductInStockException extends SearchDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.search.product_in_stock', metadata);
  }
}

export class MaxStockAlertsExceededException extends SearchDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.search.max_stock_alerts_exceeded', metadata);
  }
}

export class DuplicateStockAlertException extends SearchDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.search.duplicate_stock_alert', metadata);
  }
}

export class InvalidSearchTermException extends SearchDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.search.invalid_search_term', metadata);
  }
}

export class InvalidStockAlertIdException extends SearchDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.search.invalid_stock_alert_id', metadata);
  }
}

export class StockAlertAuthorizationException extends SearchDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.search.stock_alert_authorization', metadata);
  }
}

