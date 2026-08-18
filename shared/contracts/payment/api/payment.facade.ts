import { Injectable } from '@nestjs/common';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { IPaymentApi } from './payment-api.interface';
import { PaymentQueryService } from '../../internal/application/queries/payment.query-service';

@Injectable()
export class PaymentFacade implements IPaymentApi {
  constructor(private readonly paymentQueryService: PaymentQueryService) {}

  async getPaymentStatus(orderId: OrderId): Promise<{ status: string; amountCents: number } | null> {
    const payment = await this.paymentQueryService.findByOrderId(orderId.toString());
    if (!payment) return null;

    return {
      status: payment.status,
      amountCents: payment.authorizedAmount,
    };
  }
}
