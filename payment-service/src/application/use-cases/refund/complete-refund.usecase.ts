import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { PaymentId } from '@payment/domain/value-objects/payment-id.vo';

@Injectable()
export class CompleteRefundUseCase {
  private readonly logger = new Logger(CompleteRefundUseCase.name);

  constructor(
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(params: {
    paymentId: string;
    refundId: string;
    adminNote: string;
    adminId: string;
  }) {
    this.logger.log({ paymentId: params.paymentId, refundId: params.refundId }, 'Completing manual refund');

    const payment = await this.paymentRepository.findById(PaymentId.fromString(params.paymentId));
    if (!payment) throw new NotFoundException(`Payment ${params.paymentId} not found`);

    payment.completeRefund(params.refundId, params.adminNote, params.adminId);

    await this.paymentRepository.save(payment);

    return {
      refundId: params.refundId,
      status: 'COMPLETED',
    };
  }
}


