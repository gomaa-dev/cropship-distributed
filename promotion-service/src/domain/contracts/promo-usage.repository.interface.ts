import { UserId } from '@user/domain/value-objects/user-id.vo';

import { PromoCodeId } from '@promotion/domain/value-objects/promo-code-id.vo';
import { PromoUsage } from '../aggregates/promo-usage.entity';
import { PromoUsageId } from '../value-objects/promo-usage-id.vo';

export abstract class IPromoUsageRepository {
  abstract save(usage: PromoUsage): Promise<void>;
  abstract findById(id: PromoUsageId): Promise<PromoUsage | null>;
  abstract countByPromoCodeId(promoCodeId: PromoCodeId): Promise<number>;
  abstract countByCustomerId(promoCodeId: PromoCodeId, customerId: UserId): Promise<number>;
}

