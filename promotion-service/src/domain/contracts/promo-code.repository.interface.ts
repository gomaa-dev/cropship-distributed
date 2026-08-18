import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';

import { PromoCode } from '../aggregates/promo-code.aggregate';
import { PromoCodeValue } from '../value-objects/promo-code-value.vo';

export abstract class IPromoCodeRepository {
  abstract save(promoCode: PromoCode): Promise<void>;
  abstract findById(id: PromoCodeId): Promise<PromoCode | null>;
  abstract findByCode(code: PromoCodeValue): Promise<PromoCode | null>;
  abstract exists(id: PromoCodeId): Promise<boolean>;
}

