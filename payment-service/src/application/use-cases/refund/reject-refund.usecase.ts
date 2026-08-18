import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { PaymentId } from '@payment/domain/value-objects/payment-id.vo';

@Injectable()
export class RejectRefundUseCase {
  private readonly logger = new Logger(RejectRefundUseCase.name);

  constructor(
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(params: {
    paymentId: string;
    refundId: string;
    reason: string;
    adminId: string;
  }) {
    this.logger.log({ paymentId: params.paymentId, refundId: params.refundId }, 'Rejecting manual refund');

    const payment = await this.paymentRepository.findById(PaymentId.fromString(params.paymentId));
    if (!payment) throw new NotFoundException(`Payment ${params.paymentId} not found`);

    payment.rejectRefund(params.refundId, params.reason, params.adminId);

    await this.paymentRepository.save(payment);

    return {
      refundId: params.refundId,
      status: 'REJECTED',
    };
  }
}


