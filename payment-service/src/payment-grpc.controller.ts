import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { v4 as uuidv4 } from 'uuid';

@Controller()
export class PaymentGrpcController {
  private payments = new Map<string, any>();

  @GrpcMethod('PaymentService', 'ProcessPayment')
  processPayment(data: any): any {
    const paymentId = uuidv4();
    const transactionRef = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;
    const payment = {
      id: paymentId,
      orderId: data.orderId,
      status: 'SUCCESS',
      transactionRef,
    };
    this.payments.set(paymentId, payment);
    return payment;
  }

  @GrpcMethod('PaymentService', 'ProcessBankTransfer')
  processBankTransfer(data: any): any {
    const paymentId = uuidv4();
    const transactionRef = `BANK-${Math.floor(100000 + Math.random() * 900000)}`;
    const payment = {
      id: paymentId,
      orderId: data.orderId,
      status: 'PENDING_VERIFICATION',
      transactionRef,
    };
    this.payments.set(paymentId, payment);
    return payment;
  }

  @GrpcMethod('PaymentService', 'RefundPayment')
  refundPayment(data: any): any {
    const payment = this.payments.get(data.paymentId);
    if (payment) {
      payment.status = 'REFUNDED';
      return payment;
    }
    return { id: data.paymentId, orderId: 'ord-123', status: 'REFUNDED', transactionRef: 'REFUND-123' };
  }
}
