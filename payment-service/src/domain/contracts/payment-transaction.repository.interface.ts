import { PaymentId } from '@shared/domain/value-object/payment-id.vo';
import { PaymentTransaction } from '../aggregates/entities/payment-transaction.entity';

export abstract class IPaymentTransactionRepository {
  abstract save(transaction: PaymentTransaction): Promise<void>;
  abstract findByPaymentId(paymentId: PaymentId): Promise<PaymentTransaction | null>;
}





