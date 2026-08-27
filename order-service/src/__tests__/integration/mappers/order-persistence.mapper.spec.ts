import { OrderPersistenceMapper } from '@modules/order/infrastructure/mappers/order-persistence.mapper';
import { createTestOrder } from '@shared/testing/factories/order.factory';
import { OrderStatus } from '@shared/domain/enums/prisma-enums';

describe('OrderPersistenceMapper', () => {
  it('should map domain to persistence', () => {
    const order = createTestOrder();
    const persistence = OrderPersistenceMapper.toPersistence(order);

    expect(persistence.id).toBe(order.id.toString());
    expect(persistence.status).toBe(order.status);
    expect(persistence.totalAmount).toBe(order.totalAmount.cents);
  });

  it('should map persistence to domain', () => {
    const raw = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      orderNumber: 'cl00000000000000000000000',
      customerId: '550e8400-e29b-41d4-a716-446655440001',
      idempotencyKey: 'idem-123',
      driverId: null,
      deliveryAddressId: '550e8400-e29b-41d4-a716-446655440002',
      deliveryAddressSnapshot: { 
        street: 'Main St', 
        city: 'Cairo', 
        country: 'EG',
        state: null,
        postalCode: null,
        latitude: null,
        longitude: null,
        recipientName: 'John Doe',
        recipientPhone: '123456789'
      },
      promoCodeId: null,
      orderDate: new Date(),
      updatedAt: new Date(),
      status: OrderStatus.PENDING_CONFIRMATION,
      totalAmount: 10000n,
      discount: 0n,
      deliveryFee: 0n,
      tax: 0n,
      finalAmount: 10000n,
      paymentStatus: 'PENDING',
      paymentMethod: null,
      deliveryStatus: 'PROCESSING',
      estimatedDelivery: null,
      actualDelivery: null,
      notes: null,
      cancellationReason: null,
      deletedAt: null,
      deletedBy: null,
      items: [
        {
          id: 1,
          orderId: '550e8400-e29b-41d4-a716-446655440000',
          productId: '550e8400-e29b-41d4-a716-446655440003',
          productName: 'Apples',
          unit: 'kg',
          quantity: 1,
          unitPrice: 10000n,
          subtotal: 10000n,
        }
      ],
      statusHistory: [],
      version: 1,
    };

    const domain = OrderPersistenceMapper.toDomain(raw as any);

    expect(domain.id.toString()).toBe(raw.id);
    expect(domain.orderNumber.toString()).toBe(raw.orderNumber);
    expect(domain.status).toBe(OrderStatus.PENDING_CONFIRMATION);
    expect(domain.items.length).toBe(1);
  });
});
