import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface RefundServiceClient {
  submitRefundRequest(data: any): Observable<any>;
  listRefundsForOrder(data: any): Observable<any>;
  getRefundForOrder(data: any): Observable<any>;
  listAllRefunds(data: any): Observable<any>;
  getRefundById(data: any): Observable<any>;
  approveRefund(data: any): Observable<any>;
  rejectRefund(data: any): Observable<any>;
  retryRefund(data: any): Observable<any>;
}

@ApiTags('Refunds')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller()
export class RefundGatewayController implements OnModuleInit {
  private orderService: RefundServiceClient;

  constructor(@Inject('ORDER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.orderService = this.client.getService<RefundServiceClient>('OrderService');
  }

  // ── Customer endpoints ─────────────────────────────────────────────

  @Post('orders/:orderId/refunds')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit a refund request for an order' })
  async submitRefundRequest(
    @Param('orderId') orderId: string,
    @User('userId') customerId: string,
    @Body() body: { reasonCategory: string; reasonDetails?: string; amount?: number },
  ) {
    return lastValueFrom(
      this.orderService.submitRefundRequest({
        orderId,
        customerId,
        ...body,
      }),
    );
  }

  @Get('orders/:orderId/refunds')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List refund requests for an order (Customer)' })
  async listForOrder(@Param('orderId') orderId: string) {
    return lastValueFrom(
      this.orderService.listRefundsForOrder({ orderId }),
    );
  }

  @Get('orders/:orderId/refunds/:refundId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get refund request details (Customer)' })
  async getForOrder(@Param('refundId') refundId: string) {
    return lastValueFrom(
      this.orderService.getRefundForOrder({ refundId }),
    );
  }

  // ── Admin endpoints ────────────────────────────────────────────────
  // Permission checks are gateway-only via guards

  @Get('admin/refunds')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all refund requests (Admin)' })
  async listAll(
    @Query('status') status?: string,
    @Query('orderId') orderId?: string,
    @Query('customerId') customerId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: string,
  ) {
    return lastValueFrom(
      this.orderService.listAllRefunds({
        status,
        orderId,
        customerId,
        page,
        limit,
        sortBy,
        sortOrder,
      }),
    );
  }

  @Get('admin/refunds/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get refund request details (Admin)' })
  async getById(@Param('id') id: string) {
    return lastValueFrom(
      this.orderService.getRefundById({ id }),
    );
  }

  @Post('admin/refunds/:id/approve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Approve a refund request (Admin)' })
  async approve(
    @Param('id') id: string,
    @User('userId') adminId: string,
    @Body() body: { adminNotes?: string },
  ) {
    return lastValueFrom(
      this.orderService.approveRefund({
        id,
        adminId,
        ...body,
      }),
    );
  }

  @Post('admin/refunds/:id/reject')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reject a refund request (Admin)' })
  async reject(
    @Param('id') id: string,
    @User('userId') adminId: string,
    @Body() body: { reason?: string },
  ) {
    return lastValueFrom(
      this.orderService.rejectRefund({
        id,
        adminId,
        ...body,
      }),
    );
  }

  @Post('admin/refunds/:id/retry')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Retry a failed refund request (Admin)' })
  async retry(
    @Param('id') id: string,
    @User('userId') adminId: string,
  ) {
    return lastValueFrom(
      this.orderService.retryRefund({ id, adminId }),
    );
  }
}
