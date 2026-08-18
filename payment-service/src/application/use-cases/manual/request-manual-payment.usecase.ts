import { Injectable, Logger, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { IOrderApi } from '@shared/contracts/order/api/order-api.interface';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { OrderStatus, PaymentMethod } from '../../../domain/enums/prisma-enums';
import { Payment } from '../../../domain/aggregates/payment.aggregate';
import { Money } from '@shared/domain/value-object/money.vo';

@Injectable()
export class RequestManualPaymentUseCase {
  private readonly logger = new Logger(RequestManualPaymentUseCase.name);

  constructor(
    private readonly orderApi: IOrderApi,
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(orderId: string, adminId: string) {
    this.logger.log({ orderId, adminId }, 'Requesting manual payment');
    
    const order = await this.orderApi.getOrderById(orderId);
    if (!order) throw new NotFoundException(`Order ${orderId} not found`);

    if (order.status === 'CANCELLED' || order.status === 'COMPLETED') {
      throw new BadRequestException(`Order ${orderId} is in a final state: ${order.status}`);
    }

    let payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) {
      this.logger.log({ orderId }, 'Creating new payment record for manual request');
      
      const initialAmountNumber = order.paymentMethod === 'SPLIT_PAYMENT'
        ? (order.depositAmount || order.finalAmount)
        : order.finalAmount;

      const initialAmount = Money.fromCents(initialAmountNumber);

      payment = Payment.create({
        orderId,
        customerId: order.customerId,
        amount: initialAmount,
      });
    }

    payment.requestManualPayment(
      adminId,
      order.paymentDeadline || new Date(Date.now() + 24 * 60 * 60 * 1000),
      order.orderNumber,
    );
    await this.paymentRepository.save(payment);

    return payment.toPersistence();
  }
}



