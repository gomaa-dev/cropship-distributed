import { PaymentPersistenceMapper } from '@modules/payment/infrastructure/mappers/payment-persistence.mapper';
import { createTestPayment } from '@shared/testing/factories/payment.factory';
import { PaymentStatus } from '@shared/domain/enums/prisma-enums';

describe('PaymentPersistenceMapper', () => {
  it('should map domain to persistence', () => {
    const payment = createTestPayment();
    const persistence = PaymentPersistenceMapper.toPersistence(payment);

    expect(persistence.id).toBe(payment.id.toString());
    expect(persistence.status).toBe(payment.status);
    expect(persistence.authorizedAmount).toBe(payment.authorizedAmount.cents);
    expect(persistence.currency).toBe(payment.authorizedAmount.currency);
  });

  it('should map persistence to domain', () => {
    const raw = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      orderId: '550e8400-e29b-41d4-a716-446655440001',
      customerId: '550e8400-e29b-41d4-a716-446655440002',
      authorizedAmount: 10000n,
      capturedAmount: 0n,
      refundedAmount: 0n,
      currency: 'EGP',
      status: PaymentStatus.PENDING,
      gatewayType: 'STRIPE',
      gatewayTransactionId: null,
      gatewayAuthCode: null,
      idempotencyKey: 'idem-1',
      authorizedAt: null,
      capturedAt: null,
      settledAt: null,
      voidedAt: null,
      authorizationExpiresAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      auditEntries: [],
      refunds: [],
    };

    const domain = PaymentPersistenceMapper.toDomain(raw);

    expect(domain.id.toString()).toBe(raw.id);
    expect(domain.orderId).toBe(raw.orderId);
    expect(domain.status).toBe(PaymentStatus.PENDING);
    expect(domain.authorizedAmount.cents).toBe(10000n);
  });
});
