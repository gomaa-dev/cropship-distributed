import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class CustomerDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

/**
 * Customer Not Found Exception
 * Thrown when a customer cannot be found
 */
export class CustomerNotFoundException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.customer_not_found', metadata);
  }
}

export class SubscriptionPlanNotFoundException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.subscription_plan_not_found', metadata);
  }
}

export class InvalidPlanPricingException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_plan_pricing', metadata);
  }
}

export class InvalidTrialPeriodException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_trial_period', metadata);
  }
}

export class InvalidPlanNameException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_plan_name', metadata);
  }
}

export class PlanBenefitsEmptyException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.plan_benefits_empty', metadata);
  }
}

export class InactivePlanPricingUpdateException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.inactive_plan_pricing_update', metadata);
  }
}

export class PriceIncreaseExceededLimitException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.price_increase_exceeded_limit', metadata);
  }
}

export class BenefitEmptyException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.benefit_empty', metadata);
  }
}

export class EarlyAccessAlreadyInStateException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.early_access_already_in_state', metadata);
  }
}

export class PlanAlreadyActiveException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.plan_already_active', metadata);
  }
}

export class PlanAlreadyInactiveException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.plan_already_inactive', metadata);
  }
}

export class InvalidProRatingDaysException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_pro_rating_days', metadata);
  }
}

export class InvalidCreditCalculationDaysException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_credit_calculation_days', metadata);
  }
}

export class DaysExceedTotalException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.days_exceed_total', metadata);
  }
}

export class InvalidQuotaLimitException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_quota_limit', metadata);
  }
}

export class InvalidBenefitException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_benefit', metadata);
  }
}

export class InvalidCoordinatesException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_coordinates', metadata);
  }
}

export class MultipleDefaultAddressesException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.multiple_default_addresses', metadata);
  }
}

export class MaxAddressesExceededException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.max_addresses_exceeded', metadata);
  }
}

export class InvalidSubscriptionPlanIdException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_subscription_plan_id', metadata);
  }
}

export class NoActiveSubscriptionException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.no_active_subscription', metadata);
  }
}

export class InvalidLoyaltyPointsAmountException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_loyalty_points_amount', metadata);
  }
}

export class InsufficientLoyaltyPointsException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.insufficient_loyalty_points', metadata);
  }
}

export class CannotRemoveDefaultAddressException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.cannot_remove_default_address', metadata);
  }
}

export class AddressNotFoundException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.address_not_found', metadata);
  }
}

export class UnsupportedIntervalException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.unsupported_interval', metadata);
  }
}

export class BillingReferenceAlreadySetException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.billing_reference_already_set', metadata);
  }
}

export class InvalidSubscriptionStateTransitionException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.invalid_subscription_state_transition', metadata);
  }
}

export class NotInTrialPeriodException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.not_in_trial_period', metadata);
  }
}

export class AddressFieldRequiredException extends CustomerDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.customer.address_field_required', metadata);
  }
}

