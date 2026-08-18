import { DomainException } from '@shared/domain/base/domain-exception.base';
import { Money } from '@shared/domain/value-object/money.vo';
import { PaymentId } from '@payment/domain/value-objects/payment-id.vo';

export abstract class PaymentDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class RefundEligibilityViolationException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.refund_eligibility_violation', metadata);
  }
}

export class PaymentNotFoundException extends PaymentDomainException {
  constructor(id: string) {
    super('errors.payment.payment_not_found', { id });
  }
}

export class PaymentMethodNotFoundException extends PaymentDomainException {
  constructor(id: string) {
    super('errors.payment.payment_method_not_found', { id });
  }
}

export class PaymentBeingProcessedException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.payment_being_processed', metadata);
  }
}

export class PaymentAuthorizationFailedException extends PaymentDomainException {
  constructor(errorCode: string, errorMessage: string | null) {
    super('errors.payment.payment_authorization_failed', { errorCode, errorMessage });
  }
}

export class InvalidWebhookException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.invalid_webhook', metadata);
  }
}

export class InvalidPaymentStateException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.invalid_payment_state', metadata);
  }
}

export class CaptureExceedsAuthorizationException extends PaymentDomainException {
  constructor(amount: Money, authorizedAmount: Money) {
    super('errors.payment.capture_exceeds_authorization', { 
      amount: amount.toString(), 
      authorizedAmount: authorizedAmount.toString() 
    });
  }
}

export class AuthorizationExpiredException extends PaymentDomainException {
  constructor(paymentId: PaymentId) {
    super('errors.payment.authorization_expired', { paymentId: paymentId.toString() });
  }
}

export class InvalidPaymentTokenException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.invalid_payment_token', metadata);
  }
}

export class PaymentMissingOrderIdException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.payment_missing_order_id', metadata);
  }
}

export class PaymentMissingCustomerIdException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.payment_missing_customer_id', metadata);
  }
}

export class InvalidAuthorizedAmountException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.invalid_authorized_amount', metadata);
  }
}

export class CannotRetryRefundException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.cannot_retry_refund', metadata);
  }
}

export class MaxRefundRetriesExceededException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.max_refund_retries_exceeded', metadata);
  }
}

export class PaymentMissingGatewayTransactionException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.payment_missing_gateway_transaction', metadata);
  }
}

export class PaymentGatewayException extends PaymentDomainException {
  constructor(message: string, metadata: Record<string, any> = {}) {
    super('errors.payment.gateway_error', { ...metadata, message });
  }
}

export class GatewayRefundFailedException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.gateway_refund_failed', metadata);
  }
}

export class GatewayCaptureFailedException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.gateway_capture_failed', metadata);
  }
}

export class StepUpAuthenticationRequiredException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.step_up_authentication_required', metadata);
  }
}

export class CardDetailsRequiredException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.card_details_required', metadata);
  }
}

export class RefundExceedsBalanceException extends PaymentDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.payment.refund_exceeds_balance', metadata);
  }
}

