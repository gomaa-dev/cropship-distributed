import { Order } from '../../../modules/order/internal/domain/models/order.aggregate';
import { OrderNumber } from '../../../modules/order/internal/domain/models/value-objects/order-number.vo';
import { CustomerId } from '../../domain/value-object/customer-id.vo';
import { Money } from '../../domain/value-object/money.vo';
import { AddressId } from '../../domain/value-object/address-id.vo';
import { ShippingAddressSnapshot } from '../../../modules/order/internal/domain/models/value-objects/shipping-address-snapshot.vo';
import { UserCountry, DeliveryType, ConflictResolution } from '../../domain/enums/prisma-enums';
import { faker } from '../utils/faker';

export const createTestOrder = (
  overrides: Partial<{
    customerId: string;
    deliveryAddressId: string;
    productId: string;
    tax: Money;
    deliveryFee: Money;
    discount: Money;
    notes: string;
  }> = {},
): Order => {
  const customerId = overrides.customerId 
    ? CustomerId.fromString(overrides.customerId) 
    : CustomerId.fromString(faker.string.uuid());

  const deliveryAddressId = overrides.deliveryAddressId 
    ? AddressId.fromString(overrides.deliveryAddressId) 
    : AddressId.create();

  const snapshot = ShippingAddressSnapshot.create({
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    country: UserCountry.EG,
    recipientName: faker.person.fullName(),
    recipientPhone: faker.phone.number(),
  });

  return Order.create({
    orderNumber: OrderNumber.fromString('CS-2026-0001'),
    customerId,
    userId: faker.string.uuid(),
    idempotencyKey: faker.string.uuid(),
    deliveryAddressId,
    deliveryAddressSnapshot: snapshot,
    items: [
      {
        productId: overrides.productId ?? faker.string.uuid(),
        productNameEn: faker.commerce.productName(),
        productNameAr: faker.commerce.productName(),
        unit: 'kg',
        priceUnit: 1,
        quantity: 1,
        unitPrice: Money.fromDecimal(100),
        originalUnitPrice: null,
      },
    ],
    tax: overrides.tax ?? Money.zero(),
    deliveryFee: overrides.deliveryFee ?? Money.zero(),
    discount: overrides.discount ?? Money.zero(),
    promoCodeId: null,
    currency: 'EGP',
    notes: overrides.notes ?? faker.lorem.sentence(),
    deliverySlotId: faker.string.uuid(),
    deliveryType: DeliveryType.SAVE,
    conflictResolution: ConflictResolution.SUBSTITUTE,
  });
};
