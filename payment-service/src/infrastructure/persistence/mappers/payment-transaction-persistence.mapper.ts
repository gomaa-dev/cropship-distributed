import { PaymentTransactionEntitySchema } from 'generated/zod';
import { ManualPaymentMethodType, PaymentTransactionType } from '@shared/domain/enums/prisma-enums';
import { PaymentTransaction } from '../../../domain/aggregates/entities/payment-transaction.entity';

export class PaymentTransactionPersistenceMapper {
  static toDomain(raw: unknown): PaymentTransaction {
    const validated = PaymentTransactionEntitySchema.parse(raw);

    return PaymentTransaction.rehydrate({
      id: validated.id,
      paymentId: validated.paymentId,
      type: validated.type as PaymentTransactionType,
      method: validated.method as ManualPaymentMethodType,
      walletPhone: validated.walletPhone ?? null,
      instapayAddress: validated.instapayAddress ?? null,
      senderName: validated.senderName ?? null,
      screenshotUrls: validated.screenshotUrls,
      reference: validated.reference ?? null,
      submittedAt: validated.submittedAt,
    });
  }

  static toPersistence(transaction: PaymentTransaction): any {
    return transaction.toPersistence();
  }
}


