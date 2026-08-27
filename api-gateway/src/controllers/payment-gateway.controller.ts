import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Post,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface PaymentServiceClient {
  getPayment(data: any): Observable<any>;
  requestManualPayment(data: any): Observable<any>;
  submitManualPayment(data: any): Observable<any>;
  confirmManualPayment(data: any): Observable<any>;
  rejectManualPayment(data: any): Observable<any>;
  submitRemainingPayment(data: any): Observable<any>;
  confirmRemainingPayment(data: any): Observable<any>;
  rejectRemainingPayment(data: any): Observable<any>;
  uploadPaymentScreenshot(data: any): Observable<any>;
  paymentInitiateRefund(data: any): Observable<any>;
  paymentCompleteRefund(data: any): Observable<any>;
  paymentRejectRefund(data: any): Observable<any>;
}

@ApiTags('Payment')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('payment')
export class PaymentGatewayController implements OnModuleInit {
  private service: PaymentServiceClient;

  constructor(@Inject('PAYMENT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<PaymentServiceClient>('PaymentService');
  }

  @Get('get-payment')
  @HttpCode(HttpStatus.OK)
  async getPayment(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.getPayment({ ...query }));
  }

  @Post('request-manual-payment')
  @HttpCode(HttpStatus.OK)
  async requestManualPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.requestManualPayment({ ...body }));
  }

  @Post('submit-manual-payment')
  @HttpCode(HttpStatus.OK)
  async submitManualPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.submitManualPayment({ ...body }));
  }

  @Post('confirm-manual-payment')
  @HttpCode(HttpStatus.OK)
  async confirmManualPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.confirmManualPayment({ ...body }));
  }

  @Post('reject-manual-payment')
  @HttpCode(HttpStatus.OK)
  async rejectManualPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.rejectManualPayment({ ...body }));
  }

  @Post('submit-remaining-payment')
  @HttpCode(HttpStatus.OK)
  async submitRemainingPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.submitRemainingPayment({ ...body }));
  }

  @Post('confirm-remaining-payment')
  @HttpCode(HttpStatus.OK)
  async confirmRemainingPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.confirmRemainingPayment({ ...body }));
  }

  @Post('reject-remaining-payment')
  @HttpCode(HttpStatus.OK)
  async rejectRemainingPayment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.rejectRemainingPayment({ ...body }));
  }

  @Post('upload-payment-screenshot')
  @HttpCode(HttpStatus.OK)
  async uploadPaymentScreenshot(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.uploadPaymentScreenshot({ ...body }));
  }

  @Post('initiate-refund')
  @HttpCode(HttpStatus.OK)
  async initiateRefund(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.paymentInitiateRefund({ ...body }));
  }

  @Post('complete-refund')
  @HttpCode(HttpStatus.OK)
  async completeRefund(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.paymentCompleteRefund({ ...body }));
  }

  @Post('reject-refund')
  @HttpCode(HttpStatus.OK)
  async rejectRefund(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.paymentRejectRefund({ ...body }));
  }
}
