import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { OrderStatus, PaymentMethod } from '../../../domain/enums/prisma-enums';
import { Payment } from '../../../domain/aggregates/payment.aggregate';

@Injectable()
export class RequestManualPaymentUseCase {
  private readonly logger = new Logger(RequestManualPaymentUseCase.name);

  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(orderId: string, adminId: string) {
    this.logger.log({ orderId, adminId }, 'Requesting manual payment');
    
    const order = await this.orderRepository.findById(OrderId.fromString(orderId));
    if (!order) throw new NotFoundException(`Order ${orderId} not found`);

    if (order.status === OrderStatus.CANCELLED || order.status === OrderStatus.COMPLETED) {
      throw new BadRequestException(`Order ${orderId} is in a final state: ${order.status}`);
    }

    let payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) {
      this.logger.log({ orderId }, 'Creating new payment record for manual request');
      
      const initialAmount = order.paymentMethod === PaymentMethod.SPLIT_PAYMENT
        ? order.calculateDepositAmount()!
        : order.finalAmount;

      payment = Payment.create({
        orderId,
        customerId: order.customerId.toString(),
        amount: initialAmount,
      });
    }

    payment.requestManualPayment(
      adminId,
      order.paymentDeadline || new Date(Date.now() + 24 * 60 * 60 * 1000),
      order.orderNumber.toString(),
    );
    await this.paymentRepository.save(payment);

    return payment.toPersistence();
  }
}



