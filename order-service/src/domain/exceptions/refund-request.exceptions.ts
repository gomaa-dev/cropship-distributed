import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class RefundRequestDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class RefundRequestCustomerMismatchException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_customer_mismatch', metadata);
  }
}

export class RefundRequestNotCompletedOrderException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_not_completed_order', metadata);
  }
}

export class PaymentTooOldForAutomatedRefundException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.payment_too_old_for_automated_refund', metadata);
  }
}

export class RefundRequestAlreadyPendingException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_already_pending', metadata);
  }
}

export class RefundRequestReasonCategoryInvalidException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_reason_category_invalid', metadata);
  }
}

export class RefundAlreadyProcessedException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_already_processed', metadata);
  }
}

export class RefundWindowExpiredException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_window_expired', metadata);
  }
}

export class InvalidRefundAmountException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_refund_amount', metadata);
  }
}

export class RefundExceedsBalanceException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_exceeds_balance', metadata);
  }
}

export class RestockingFeeExceedsRefundException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.restocking_fee_exceeds_refund', metadata);
  }
}

export class RestockingFeeNotesRequiredException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.restocking_fee_notes_required', metadata);
  }
}

export class ReasonDetailsRequiredException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.reason_details_required', metadata);
  }
}

export class RefundRequestInvalidStateException extends RefundRequestDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_invalid_state', metadata);
  }
}

