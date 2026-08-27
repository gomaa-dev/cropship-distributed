import { Order } from '@modules/order/domain/models/order.aggregate';
import { OrderNumber } from '@modules/order/domain/models/value-objects/order-number.vo';
import { ShippingAddressSnapshot } from '@modules/order/domain/models/value-objects/shipping-address-snapshot.vo';
import { ConflictResolution, DeliveryType, OrderStatus, PaymentMethod, UserCountry } from '@shared/domain/enums/prisma-enums';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { DriverId } from '@shared/domain/value-object/driver-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';


describe('Order Aggregate', () => {
  const customerId = CustomerId.create();
  const addressSnapshot = ShippingAddressSnapshot.create({
    street: '123 Main St',
    city: 'Cairo',
    country: UserCountry.EG,
  });

  const cartItems = [
    {
      productId: 'prod-1',
      productNameEn: 'Apples',
      productNameAr: 'تفاح',
      unit: 'kg',
      priceUnit: 1,
      quantity: 2,
      unitPrice: Money.fromCents(1000n, 'EGP'), // 10 EGP
      originalUnitPrice: null,
    },
  ];

  it('should capture snapshotted prices and address at creation', () => {
    const order = Order.create({
      orderNumber: OrderNumber.fromString('CS-2026-0001'),
      customerId,
      userId: 'user-123',
      idempotencyKey: 'key-123',
      deliveryAddressId: null,
      deliveryAddressSnapshot: addressSnapshot,
      paymentMethod: PaymentMethod.FULL_PAYMENT,
      deliverySlotId: 'slot_123',
      deliveryType: DeliveryType.REGULAR,
      conflictResolution: ConflictResolution.SUBSTITUTE,
      items: cartItems,
      tax: Money.fromCents(140n, 'EGP'),
      deliveryFee: Money.fromCents(500n, 'EGP'),
      discount: Money.zero('EGP'),
      promoCodeId: null,
      currency: 'EGP',
      notes: null,
    });

    expect(order.items).toHaveLength(1);
    expect(order.items[0].unitPrice.cents).toBe(1000n);
    expect(order.items[0].subtotal.cents).toBe(2000n);
    expect(order.finalAmount.cents).toBe(2640n); // 2000 + 140 + 500

    const props = order.toObject();
    expect(props.deliveryAddressSnapshot.street).toBe('123 Main St');
    expect(props.currency).toBe('EGP');
  });

  describe('State Transitions', () => {
    let order: Order;

    beforeEach(() => {
      order = Order.create({
        orderNumber: OrderNumber.fromString('CS-2026-0001'),
        customerId,
        userId: 'user-123',
        idempotencyKey: 'key-test',
        deliveryAddressId: null,
        deliveryAddressSnapshot: addressSnapshot,
        paymentMethod: PaymentMethod.FULL_PAYMENT,
        deliverySlotId: 'slot_123',
        deliveryType: DeliveryType.REGULAR,
        conflictResolution: ConflictResolution.SUBSTITUTE,
        items: cartItems,
        tax: Money.zero('EGP'),
        deliveryFee: Money.zero('EGP'),
        discount: Money.zero('EGP'),
        promoCodeId: null,
        currency: 'EGP',
        notes: null,
      });
    });

    it('should confirm order and include adminId in event', () => {
      order.confirmByAdmin('actor-1', PaymentMethod.FULL_PAYMENT);
      expect(order.status).toBe(OrderStatus.PENDING_PAYMENT);
      expect(order.statusHistory).toHaveLength(2);
      
      const event = order.domainEvents.find(e => e.eventName === 'OrderConfirmedByAdmin') as any;
      expect(event).toBeDefined();
      expect(event.payload.adminId).toBe('actor-1');
    });

    it('should cancel order', () => {
      order.cancel('Out of stock', 'actor-1');
      expect(order.status).toBe(OrderStatus.CANCELLED);
    });

    it('should reject cancelling a completed order', () => {
      order.confirmByAdmin('admin-1', PaymentMethod.FULL_PAYMENT);
      order.recordPaymentSuccess(undefined, 'actor-1');
      order.process('actor-1');
      order.ship(DriverId.create(), undefined, new Date(), 'actor-1');
      order.deliver('actor-1');

      try {
        order.cancel('Reason');
        fail('Should have thrown');
      } catch (e: any) {
        expect(e.i18nKey).toBe('errors.order.invalid_state');
      }
    });

    it('should record payment success and confirm order', () => {
      order.confirmByAdmin('admin-1', PaymentMethod.FULL_PAYMENT);
      order.recordPaymentSuccess(undefined, 'actor-1');
      order.process('actor-1');
      expect(order.status).toBe(OrderStatus.PROCESSING);
      expect(order.domainEvents.some((e) => e.constructor.name === 'OrderPaidEvent')).toBeTruthy();
    });
  });

  it('should validate invariants (no empty items)', () => {
    try {
      Order.create({
        orderNumber: OrderNumber.fromString('CS-2026-0001'),
        customerId,
        userId: 'user-123',
        idempotencyKey: 'test-idempotency-key',
        deliveryAddressId: null,
        deliveryAddressSnapshot: addressSnapshot,
        paymentMethod: PaymentMethod.FULL_PAYMENT,
        deliverySlotId: 'slot_123',
        deliveryType: DeliveryType.REGULAR,
        conflictResolution: ConflictResolution.SUBSTITUTE,
        items: [],
        tax: Money.zero('EGP'),
        deliveryFee: Money.zero('EGP'),
        discount: Money.zero('EGP'),
        promoCodeId: null,
        currency: 'EGP',
        notes: null,
      });
      fail('Should have thrown');
    } catch (e: any) {
      expect(e.i18nKey).toBe('errors.order.empty_order');
    }
  });
});
