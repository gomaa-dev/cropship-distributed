import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { PaymentQueryService } from '../../application/queries/payment-query.service';
import { 
  RequestManualPaymentUseCase, 
  SubmitManualPaymentUseCase,
  ConfirmManualPaymentUseCase,
  RejectManualPaymentUseCase,
  SubmitRemainingPaymentUseCase,
  ConfirmRemainingPaymentUseCase,
  RejectRemainingPaymentUseCase,
  UploadPaymentScreenshotUseCase
} from '../../application/use-cases/manual-payment.use-cases';
import {
  InitiateRefundUseCase,
  CompleteRefundUseCase,
  RejectRefundUseCase
} from '../../application/use-cases/refund.use-cases';
import {
  ConfirmPaymentDto,
  InitiateRefundDto,
  RejectPaymentDto,
  RequestManualPaymentDto,
  SubmitPaymentDto,
} from '@shared/dtos/payment';

export interface PaymentIdPayload {
  id: string;
}

export interface PaymentRefundPayload {
  paymentId: string;
  refundId: string;
  reason?: string;
}

@Controller()
export class PaymentGrpcController {
  constructor(
    private readonly paymentQueryService: PaymentQueryService,
    private readonly requestManualPayment: RequestManualPaymentUseCase,
    private readonly submitManualPayment: SubmitManualPaymentUseCase,
    private readonly confirmManualPayment: ConfirmManualPaymentUseCase,
    private readonly rejectManualPayment: RejectManualPaymentUseCase,
    private readonly submitRemainingPayment: SubmitRemainingPaymentUseCase,
    private readonly confirmRemainingPayment: ConfirmRemainingPaymentUseCase,
    private readonly rejectRemainingPayment: RejectRemainingPaymentUseCase,
    private readonly uploadPaymentScreenshot: UploadPaymentScreenshotUseCase,
    private readonly initiateRefund: InitiateRefundUseCase,
    private readonly completeRefund: CompleteRefundUseCase,
    private readonly rejectRefund: RejectRefundUseCase
  ) {}

  @GrpcMethod('PaymentService', 'GetPayment')
  async getPayment(data: PaymentIdPayload) {
    return this.paymentQueryService.getPayment(data.id);
  }
  
  @GrpcMethod('PaymentService', 'RequestManualPayment')
  async handleRequestManualPayment(data: RequestManualPaymentDto) {
    return this.requestManualPayment.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'SubmitManualPayment')
  async handleSubmitManualPayment(data: SubmitPaymentDto) {
    return this.submitManualPayment.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'ConfirmManualPayment')
  async handleConfirmManualPayment(data: ConfirmPaymentDto) {
    return this.confirmManualPayment.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'RejectManualPayment')
  async handleRejectManualPayment(data: RejectPaymentDto) {
    return this.rejectManualPayment.execute(data as any);
  }
  
  @GrpcMethod('PaymentService', 'SubmitRemainingPayment')
  async handleSubmitRemainingPayment(data: SubmitPaymentDto) {
    return this.submitRemainingPayment.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'ConfirmRemainingPayment')
  async handleConfirmRemainingPayment(data: ConfirmPaymentDto) {
    return this.confirmRemainingPayment.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'RejectRemainingPayment')
  async handleRejectRemainingPayment(data: RejectPaymentDto) {
    return this.rejectRemainingPayment.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'UploadPaymentScreenshot')
  async handleUploadPaymentScreenshot(data: { paymentId: string; screenshotUrl: string }) {
    return this.uploadPaymentScreenshot.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'PaymentInitiateRefund')
  async handleInitiateRefund(data: InitiateRefundDto) {
    return this.initiateRefund.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'PaymentCompleteRefund')
  async handleCompleteRefund(data: PaymentRefundPayload) {
    return this.completeRefund.execute(data as any);
  }

  @GrpcMethod('PaymentService', 'PaymentRejectRefund')
  async handleRejectRefund(data: PaymentRefundPayload) {
    return this.rejectRefund.execute(data as any);
  }
}
