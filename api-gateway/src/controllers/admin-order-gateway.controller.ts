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
import { User } from '@shared/common/decorators/user.decorator';

interface AdminOrderServiceClient {
  adminOrderFindAll(data: any): Observable<any>;
  adminOrderGetPendingOrders(data: any): Observable<any>;
  adminOrderGetOrderDetails(data: any): Observable<any>;
  adminOrderConfirmOrder(data: any): Observable<any>;
  adminOrderGeneratePaymentLink(data: any): Observable<any>;
  adminOrderProcessOrder(data: any): Observable<any>;
  adminOrderCancelOrder(data: any): Observable<any>;
  adminOrderCancelOrderWithRefund(data: any): Observable<any>;
  adminOrderRecordPayment(data: any): Observable<any>;
  adminOrderRevertToPaid(data: any): Observable<any>;
  adminOrderMarkPaid(data: any): Observable<any>;
  adminOrderForfeitDeposit(data: any): Observable<any>;
  adminOrderShipOrder(data: any): Observable<any>;
  adminOrderDeliverOrder(data: any): Observable<any>;
  adminOrderAddNote(data: any): Observable<any>;
}

@ApiTags('Admin / Orders')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-order')
export class AdminOrderGatewayController implements OnModuleInit {
  private service: AdminOrderServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminOrderServiceClient>('AdminService');
  }

  @Get('find-all')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin: List all orders' })
  async findAll(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminOrderFindAll({ ...query }));
  }

  @Get('get-pending-orders')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all pending orders' })
  async getPendingOrders(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminOrderGetPendingOrders({ ...query }));
  }

  @Get('get-order-details')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get order details' })
  async getOrderDetails(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminOrderGetOrderDetails({ ...query }));
  }

  @Post('confirm-order')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Confirm a pending order' })
  async confirmOrder(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderConfirmOrder({ adminId, ...body }));
  }

  @Post('generate-payment-link')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'DEPRECATED: Generate Paymob link (DISABLED)' })
  async generatePaymentLink(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderGeneratePaymentLink({ ...body }));
  }

  @Post('process-order')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark order as processing' })
  async processOrder(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderProcessOrder({ adminId, ...body }));
  }

  @Post('cancel-order')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel an order' })
  async cancelOrder(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderCancelOrder({ adminId, ...body }));
  }

  @Post('cancel-order-with-refund')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel an order and initiate refund' })
  async cancelOrderWithRefund(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderCancelOrderWithRefund({ adminId, ...body }));
  }

  @Post('record-payment')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Record manual payment receipt (Full or Partial)' })
  async recordPayment(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderRecordPayment({ adminId, ...body }));
  }

  @Post('revert-to-paid')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Revert order from Processing/Shipped back to Paid' })
  async revertToPaid(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderRevertToPaid({ adminId, ...body }));
  }

  @Post('mark-paid')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark remaining 70% payment received (COD)' })
  async markPaid(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderMarkPaid({ adminId, ...body }));
  }

  @Post('forfeit-deposit')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Forfeit deposit (COD delivery refused)' })
  async forfeitDeposit(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderForfeitDeposit({ adminId, ...body }));
  }

  @Post('ship-order')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Ship an order' })
  async shipOrder(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderShipOrder({ adminId, ...body }));
  }

  @Post('deliver-order')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deliver an order' })
  async deliverOrder(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderDeliverOrder({ adminId, ...body }));
  }

  @Post('add-note')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Add note to order' })
  async addNote(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminOrderAddNote({ adminId, ...body }));
  }
}
