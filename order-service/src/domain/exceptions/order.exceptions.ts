import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class OrderDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class GeneralOrderException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.general_error', metadata);
  }
}

export class CustomerNotFoundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.customer_not_found', metadata);
  }
}

export class ShippingAddressNotFoundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.shipping_address_not_found', metadata);
  }
}

export class PaymentMethodNotFoundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.payment_method_not_found', metadata);
  }
}

export class RefundRequestStatusException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_status_invalid', metadata);
  }
}

export class RefundRequestNotFoundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_not_found', metadata);
  }
}

export class OrderNotFoundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.order_not_found', metadata);
  }
}

export class InvalidOrderStateException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_state', metadata);
  }
}

export class InvalidCartStatusException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_cart_status', metadata);
  }
}

export class EmptyCartException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.empty_cart', metadata);
  }
}

export class DuplicateOrderException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.duplicate_order', metadata);
  }
}

export class InvalidAddressException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_address', metadata);
  }
}

export class InvalidOrderNumberException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_order_number', metadata);
  }
}

export class EmptyOrderException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.empty_order', metadata);
  }
}

export class InvalidOrderAmountException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_order_amount', metadata);
  }
}

export class DepositRequiredException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.deposit_required', metadata);
  }
}

export class InvalidDepositAmountException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_deposit_amount', metadata);
  }
}

export class UnpaidOrderRefundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.unpaid_order_refund', metadata);
  }
}

export class CompletedOrderDeletionException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.completed_order_deletion', metadata);
  }
}

export class InvalidOrderItemQuantityException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_order_item_quantity', metadata);
  }
}

export class RefundRequestInvalidStateException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.refund_request_invalid_state', metadata);
  }
}

export class RestockingFeeExceedsRefundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.restocking_fee_exceeds_refund', metadata);
  }
}

export class InvalidRefundAmountException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.invalid_refund_amount', metadata);
  }
}

export class ReasonDetailsRequiredException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.reason_details_required', metadata);
  }
}

export class CancellationReasonRequiredException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.cancellation_reason_required', metadata);
  }
}

export class OrderProcessingCancellationException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.processing_cancellation_warning', metadata);
  }
}

export class OrderShippedCancellationException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.shipped_cancellation_denied', metadata);
  }
}

export class OrderDeliveredCancellationException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.delivered_cancellation_denied', metadata);
  }
}

export class CustomerStandingException extends OrderDomainException {
  constructor(customerId: string, reason: string) {
    super('errors.order.customer_standing_invalid', { customerId, reason });
  }
}

export class PaymentLinkAttemptsExceededException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.payment_link_attempts_exceeded', metadata);
  }
}

export class ReorderFailedException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.reorder_failed', metadata);
  }
}

export class DeliveryOptionNotFoundException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.delivery_option_not_found', metadata);
  }
}

export class InactiveDeliveryOptionException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.inactive_delivery_option', metadata);
  }
}

export class MinimumOrderAmountNotMetException extends OrderDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.order.minimum_order_amount_not_met', metadata);
  }
}


