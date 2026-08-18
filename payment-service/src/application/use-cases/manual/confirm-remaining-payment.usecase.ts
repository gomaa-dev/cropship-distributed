import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';

@Injectable()
export class ConfirmRemainingPaymentUseCase {
  private readonly logger = new Logger(ConfirmRemainingPaymentUseCase.name);

  constructor(
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(orderId: string, adminId: string) {
    this.logger.log({ orderId, adminId }, 'Confirming remaining payment');

    const payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) throw new NotFoundException(`Payment record for order ${orderId} not found`);

    payment.confirmRemainingPayment(adminId);
    await this.paymentRepository.save(payment);

    return payment.toPersistence();
  }
}



