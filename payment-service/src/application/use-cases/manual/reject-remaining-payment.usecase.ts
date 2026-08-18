import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';

@Injectable()
export class RejectRemainingPaymentUseCase {
  private readonly logger = new Logger(RejectRemainingPaymentUseCase.name);

  constructor(
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(orderId: string, adminId: string, reason: string) {
    this.logger.log({ orderId, adminId, reason }, 'Rejecting remaining payment');

    const payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) throw new NotFoundException(`Payment record for order ${orderId} not found`);

    payment.rejectRemainingPayment({
      reason,
      adminId,
    });
    await this.paymentRepository.save(payment);

    return payment.toPersistence();
  }
}



