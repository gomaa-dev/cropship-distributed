import { PromotionCampaign } from '../../../modules/promotion/internal/domain/models/promotion-campaign.aggregate';
import {
  CampaignBudget,
  ValidityWindow,
} from '../../../modules/promotion/internal/domain/value-objects';
import { Money } from '../../domain/value-object/money.vo';
import { faker } from '../utils/faker';

export const createTestCampaign = (
  overrides: Partial<{
    name: string;
    totalBudget: number;
    validFrom: Date;
    validUntil: Date;
    createdBy: string;
  }> = {},
): PromotionCampaign => {
  const budget = CampaignBudget.create(
    overrides.totalBudget ? Money.fromDecimal(overrides.totalBudget) : Money.fromDecimal(10000),
  );
  const schedule = ValidityWindow.create(
    overrides.validFrom ?? faker.date.past(),
    overrides.validUntil ?? faker.date.future(),
  );

  return PromotionCampaign.create({
    name: overrides.name ?? faker.commerce.productName() + ' Campaign',
    targeting: {
      targetSegment: [],
      targetCountries: ['EG'],
      targetCustomerTypes: [],
    },
    budget,
    schedule,
    createdBy: overrides.createdBy ?? faker.string.uuid(),
  });
};
