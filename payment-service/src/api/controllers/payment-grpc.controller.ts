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
  async getPayment(data: any) {
    return this.paymentQueryService.getPayment(data.id);
  }
  
  @GrpcMethod('PaymentService', 'RequestManualPayment')
  async handleRequestManualPayment(data: any) { return this.requestManualPayment.execute(data); }

  @GrpcMethod('PaymentService', 'SubmitManualPayment')
  async handleSubmitManualPayment(data: any) { return this.submitManualPayment.execute(data); }

  @GrpcMethod('PaymentService', 'ConfirmManualPayment')
  async handleConfirmManualPayment(data: any) { return this.confirmManualPayment.execute(data); }

  @GrpcMethod('PaymentService', 'RejectManualPayment')
  async handleRejectManualPayment(data: any) { return this.rejectManualPayment.execute(data); }
  
  @GrpcMethod('PaymentService', 'SubmitRemainingPayment')
  async handleSubmitRemainingPayment(data: any) { return this.submitRemainingPayment.execute(data); }

  @GrpcMethod('PaymentService', 'ConfirmRemainingPayment')
  async handleConfirmRemainingPayment(data: any) { return this.confirmRemainingPayment.execute(data); }

  @GrpcMethod('PaymentService', 'RejectRemainingPayment')
  async handleRejectRemainingPayment(data: any) { return this.rejectRemainingPayment.execute(data); }

  @GrpcMethod('PaymentService', 'UploadPaymentScreenshot')
  async handleUploadPaymentScreenshot(data: any) { return this.uploadPaymentScreenshot.execute(data); }

  @GrpcMethod('PaymentService', 'InitiateRefund')
  async handleInitiateRefund(data: any) { return this.initiateRefund.execute(data); }

  @GrpcMethod('PaymentService', 'CompleteRefund')
  async handleCompleteRefund(data: any) { return this.completeRefund.execute(data); }

  @GrpcMethod('PaymentService', 'RejectRefund')
  async handleRejectRefund(data: any) { return this.rejectRefund.execute(data); }
}
