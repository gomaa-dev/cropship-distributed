import { OrderId } from '../../../../shared/domain/value-object/order-id.vo';

export abstract class IPaymentApi {
  abstract getPaymentStatus(orderId: OrderId): Promise<{ status: string; amountCents: number } | null>;
}

