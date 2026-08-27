import { PromoCode } from '../../../modules/promotion/internal/domain/models/promo-code.aggregate';
import {
  CampaignId,
  CustomerRestrictions,
  Discount,
  ProductRestrictions,
  PromoCodeValue,
  UsageLimits,
  ValidityWindow,
} from '../../../modules/promotion/internal/domain/value-objects';
import { faker } from '../utils/faker';

export const createTestPromoCode = (
  overrides: Partial<{
    campaignId: string;
    code: string;
    discountValue: number;
    maxTotalUses: number;
    validFrom: Date;
    validUntil: Date;
    createdBy: string;
  }> = {},
): PromoCode => {
  const code = PromoCodeValue.fromString(
    overrides.code ?? faker.string.alphanumeric(10).toUpperCase(),
  );
  const discount = Discount.percentage(overrides.discountValue ?? 1000); // 10%
  const usageLimits = UsageLimits.create(overrides.maxTotalUses ?? 100);
  const validity = ValidityWindow.create(
    overrides.validFrom ?? faker.date.past(),
    overrides.validUntil ?? faker.date.future(),
  );
  const productRestrictions = ProductRestrictions.create({});
  const customerRestrictions = CustomerRestrictions.create({});

  return PromoCode.create({
    campaignId: overrides.campaignId ? CampaignId.fromString(overrides.campaignId) : undefined,
    code,
    discount,
    usageLimits,
    validity,
    productRestrictions,
    customerRestrictions,
    createdBy: overrides.createdBy ?? faker.string.uuid(),
  });
};
