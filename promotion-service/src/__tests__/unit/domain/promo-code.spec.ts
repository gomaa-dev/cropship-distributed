import { PromoCode } from '@modules/promotion/domain/models/promo-code.aggregate';
import {
  CustomerRestrictions,
  Discount,
  ProductRestrictions,
  PromoCodeValue,
  UsageLimits,
  ValidityWindow,
} from '@modules/promotion/domain/value-objects';

describe('PromoCode', () => {
  const commonDeps = {
    productRestrictions: ProductRestrictions.create({}),
    customerRestrictions: CustomerRestrictions.create({}),
  };

  it('should be created correctly', () => {
    const promoCode = PromoCode.create({
      code: PromoCodeValue.fromString('SAVE10'),
      discount: Discount.percentage(1000), // 10%
      usageLimits: UsageLimits.create(100, 1),
      validity: ValidityWindow.create(new Date(), new Date(Date.now() + 86400000)),
      createdBy: 'admin-1',
      ...commonDeps,
    });

    expect(promoCode.code.value).toBe('SAVE10');
    expect(promoCode.isActive).toBe(true);
  });

  it('should update correctly', () => {
    const promoCode = PromoCode.create({
      code: PromoCodeValue.fromString('SAVE10'),
      discount: Discount.percentage(1000),
      usageLimits: UsageLimits.create(100, 1),
      validity: ValidityWindow.create(new Date(), new Date(Date.now() + 86400000)),
      createdBy: 'admin-1',
      ...commonDeps,
    });

    const newUsageLimits = UsageLimits.create(200, 2);
    promoCode.update({
      usageLimits: newUsageLimits,
      updatedBy: 'admin-2',
    });

    expect(promoCode.toObject().usageLimits.maxTotal).toBe(200);
    expect(promoCode.toObject().updatedBy).toBe('admin-2');
  });

  it('should deactivate correctly', () => {
    const promoCode = PromoCode.create({
      code: PromoCodeValue.fromString('SAVE10'),
      discount: Discount.percentage(1000),
      usageLimits: UsageLimits.create(100, 1),
      validity: ValidityWindow.create(new Date(), new Date(Date.now() + 86400000)),
      createdBy: 'admin-1',
      ...commonDeps,
    });

    promoCode.deactivate('admin-2');
    expect(promoCode.isActive).toBe(false);
    expect(promoCode.toObject().updatedBy).toBe('admin-2');
  });
});
