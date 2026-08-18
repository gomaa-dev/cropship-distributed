import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Money } from '@shared/domain/value-object/money.vo';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { RefundTransaction } from '../../../domain/aggregates/entities/refund-transaction.entity';
import { PaymentId } from '@payment/domain/value-objects/payment-id.vo';

@Injectable()
export class InitiateRefundUseCase {
  private readonly logger = new Logger(InitiateRefundUseCase.name);

  constructor(
    private readonly paymentRepository: IPaymentRepository,
  ) {}

  async execute(params: {
    paymentId: string;
    amountCents: number;
    reason: string;
    adminId: string;
    refundRequestId?: string;
  }) {
    this.logger.log({ paymentId: params.paymentId, amount: params.amountCents }, 'Initiating manual refund');

    const payment = await this.paymentRepository.findById(PaymentId.fromString(params.paymentId));
    if (!payment) throw new NotFoundException(`Payment ${params.paymentId} not found`);

    const amount = Money.fromCents(BigInt(params.amountCents), payment.authorizedAmount.currency);

    const refundTransaction = RefundTransaction.create({
      paymentId: payment.id.toString(),
      amount,
      refundRequestId: params.refundRequestId || null,
      reason: params.reason,
      restockingFeeApplied: false,
      restockingFeeAmount: null,
      initiatedBy: params.adminId,
    });

    payment.initiateRefund(refundTransaction, params.adminId);

    await this.paymentRepository.save(payment);

    return {
      refundId: refundTransaction.id,
      status: refundTransaction.status,
    };
  }
}


