import { Payment } from '../../../modules/payment/internal/domain/models/payment.aggregate';
import { Money } from '../../domain/value-object/money.vo';
import { PaymentStatus } from '../../domain/enums/prisma-enums';
import { faker } from '../utils/faker';

export const createTestPayment = (
  overrides: Partial<{
    orderId: string;
    customerId: string;
    amount: Money;
    status: PaymentStatus;
  }> = {},
): Payment => {
  const amount = overrides.amount ?? Money.fromDecimal(faker.number.float({ min: 1, max: 1000 }));
  
  const payment = Payment.create({
    orderId: overrides.orderId ?? faker.string.uuid(),
    customerId: overrides.customerId ?? faker.string.uuid(),
    amount: amount,
  });

  if (overrides.status && overrides.status !== PaymentStatus.PENDING) {
    return Payment.rehydrate({
      ...payment.toObject(),
      status: overrides.status,
    });
  }

  return payment;
};
