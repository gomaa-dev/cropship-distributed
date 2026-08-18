import { PaymentId } from '@payment/domain/value-objects/payment-id.vo';
import { Payment } from '../aggregates/payment.aggregate';

export abstract class IPaymentRepository {
  abstract save(payment: Payment): Promise<void>;
  abstract findById(id: PaymentId): Promise<Payment | null>;
  abstract findByOrderId(orderId: string): Promise<Payment | null>;
}


