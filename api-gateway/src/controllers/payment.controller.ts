import { Controller, Post, Get, Put, Delete, Body, Param, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Controller('payments')
export class PaymentController implements OnModuleInit {
  private paymentService: any;

  constructor(@Inject('PAYMENT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.paymentService = this.client.getService<any>('PaymentService');
  }

  @Post('process')
  processPayment(@Body() body: any): Observable<any> {
    return this.paymentService.processPayment(body);
  }

  @Post('authorize')
  authorizePayment(@Body() body: any): Observable<any> {
    return this.paymentService.authorizePayment(body);
  }

  @Post('capture')
  capturePayment(@Body() body: any): Observable<any> {
    return this.paymentService.capturePayment(body);
  }

  @Post('refunds/initiate')
  initiateRefund(@Body() body: any): Observable<any> {
    return this.paymentService.initiateRefund(body);
  }

  @Post('refunds/complete')
  completeRefund(@Body() body: any): Observable<any> {
    return this.paymentService.completeRefund(body);
  }

  @Post('refunds/reject')
  rejectRefund(@Body() body: any): Observable<any> {
    return this.paymentService.rejectRefund(body);
  }

  // Manual payment flow
  @Post('manual/request')
  requestManualPayment(@Body() body: any): Observable<any> {
    return this.paymentService.requestManualPayment(body);
  }

  @Post('manual/submit')
  submitManualPayment(@Body() body: any): Observable<any> {
    return this.paymentService.submitManualPayment(body);
  }

  @Post('manual/confirm')
  confirmManualPayment(@Body() body: any): Observable<any> {
    return this.paymentService.confirmManualPayment(body);
  }

  @Post('manual/reject')
  rejectManualPayment(@Body() body: any): Observable<any> {
    return this.paymentService.rejectManualPayment(body);
  }

  @Post('manual/screenshot')
  uploadPaymentScreenshot(@Body() body: any): Observable<any> {
    return this.paymentService.uploadPaymentScreenshot(body);
  }

  @Get('order/:id')
  findPaymentByOrderId(@Param('id') id: string): Observable<any> {
    return this.paymentService.findPaymentByOrderId({ id });
  }
}
