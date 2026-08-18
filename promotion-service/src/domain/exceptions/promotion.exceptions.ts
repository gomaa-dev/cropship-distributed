import { DomainException } from '@shared/domain/base/domain-exception.base';

export abstract class PromotionDomainException extends DomainException {
  constructor(i18nKey: string, metadata: Record<string, any> = {}) {
    super(i18nKey, metadata);
  }
}

export class CampaignNotFoundException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.campaign_not_found', metadata);
  }
}

export class InvalidCampaignTransitionException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.invalid_campaign_transition', metadata);
  }
}

export class PromoCodeExhaustedException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.promo_code_exhausted', metadata);
  }
}

export class PromoCodeExpiredException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.promo_code_expired', metadata);
  }
}

export class PromoCodeNotFoundException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.promo_code_not_found', metadata);
  }
}

export class PromoNotStackableException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.promo_not_stackable', metadata);
  }
}

export class RateLimitExceededException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.rate_limit_exceeded', metadata);
  }
}

export class PromoCodeNotActiveException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.promo_code_not_active', metadata);
  }
}

export class CustomerNotEligibleForPromoException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.customer_not_eligible', metadata);
  }
}

export class MinimumOrderValueNotMetException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.min_order_value_not_met', metadata);
  }
}

export class CustomerUsageLimitExceededException extends PromotionDomainException {
  constructor(metadata: Record<string, any> = {}) {
    super('errors.promotion.customer_usage_limit_exceeded', metadata);
  }
}

