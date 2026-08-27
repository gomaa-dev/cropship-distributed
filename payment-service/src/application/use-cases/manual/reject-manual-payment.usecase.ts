import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { RejectPaymentDto } from '../../../application/dtos/manual/reject-payment.dto';

@Injectable()
export class RejectManualPaymentUseCase {
  private readonly logger = new Logger(RejectManualPaymentUseCase.name);

  constructor(
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(orderId: string, adminId: string, dto: RejectPaymentDto) {
    this.logger.log({ orderId, adminId, reason: dto.reason }, 'Rejecting manual payment');

    const payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) throw new NotFoundException(`Payment record for order ${orderId} not found`);

    payment.rejectManualPayment({
      reason: dto.reason,
      adminId,
    });
    await this.paymentRepository.save(payment);

    return payment.toPersistence();
  }
}




