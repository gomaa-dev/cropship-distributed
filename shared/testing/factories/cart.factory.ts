import { Cart } from '../../../modules/cart/internal/domain/models/cart.aggregate';
import { CustomerId } from '../../domain/value-object/customer-id.vo';
import { CartStatus } from '../../domain/enums/prisma-enums';
import { faker } from '../utils/faker';

export const createTestCart = (
  overrides: Partial<{
    customerId: string;
    status: CartStatus;
    currency: string;
  }> = {},
): Cart => {
  const customerId = overrides.customerId 
    ? CustomerId.fromString(overrides.customerId) 
    : CustomerId.fromString(faker.string.uuid());

  const cart = Cart.create(customerId);

  if ((overrides.status && overrides.status !== CartStatus.ACTIVE) || overrides.currency) {
    return Cart.rehydrate({
      ...cart.toPersistence(),
      status: overrides.status ?? CartStatus.ACTIVE,
      currency: overrides.currency ?? 'EGP',
    });
  }

  return cart;
};
