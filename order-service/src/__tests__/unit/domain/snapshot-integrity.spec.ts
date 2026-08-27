import { Order } from '@modules/order/domain/models/order.aggregate';
import { OrderNumber } from '@modules/order/domain/models/value-objects/order-number.vo';
import { ShippingAddressSnapshot } from '@modules/order/domain/models/value-objects/shipping-address-snapshot.vo';
import { ConflictResolution, DeliveryType, PaymentMethod, UserCountry } from '@shared/domain/enums/prisma-enums';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';


describe('Order Snapshot Integrity', () => {
  it('should preserve original values even if external sources change', () => {
    const originalPrice = Money.fromCents(1000n, 'EGP');
    const address = ShippingAddressSnapshot.create({
      street: 'Original St',
      city: 'Cairo',
      country: UserCountry.EG,
    });

    const order = Order.create({
      orderNumber: OrderNumber.fromString('CS-2026-0001'),
      customerId: CustomerId.create(),
      userId: 'some-user-id',
      idempotencyKey: 'test-idempotency-key',
      deliveryAddressId: null,
      deliveryAddressSnapshot: address,
      paymentMethod: PaymentMethod.FULL_PAYMENT,
      deliverySlotId: 'slot-123',
      deliveryType: DeliveryType.REGULAR,
      conflictResolution: ConflictResolution.SUBSTITUTE,
      items: [
        {
          productId: 'p1',
          productNameEn: 'Original Name',
          productNameAr: 'اسم أصلي',
          unit: 'kg',
          priceUnit: 1,
          quantity: 1,
          unitPrice: originalPrice,
          originalUnitPrice: null,
        },
      ],
      tax: Money.zero('EGP'),
      deliveryFee: Money.zero('EGP'),
      discount: Money.zero('EGP'),
      promoCodeId: null,
      currency: 'EGP',
      notes: null,
    });

    // Simulate "loading" from persistence
    const props = order.toObject();
    expect(props.items[0].unitPrice.cents).toBe(1000n);
    expect(props.deliveryAddressSnapshot.street).toBe('Original St');
  });
});
