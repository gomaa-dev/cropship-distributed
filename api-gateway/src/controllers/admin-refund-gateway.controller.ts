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

interface AdminRefundServiceClient {
  adminRefundGetPayments(data: any): Observable<any>;
  adminRefundGetFinancialStats(data: any): Observable<any>;
  adminRefundGetPendingRefunds(data: any): Observable<any>;
  adminRefundGetRefundDetails(data: any): Observable<any>;
  adminRefundApproveRefund(data: any): Observable<any>;
  adminRefundRejectRefund(data: any): Observable<any>;
}

@ApiTags('Admin / Payments & Refunds')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-refund')
export class AdminRefundGatewayController implements OnModuleInit {
  private service: AdminRefundServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminRefundServiceClient>('AdminService');
  }

  @Get('get-payments')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all payments' })
  async getPayments(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminRefundGetPayments({ ...query }));
  }

  @Get('get-financial-stats')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get financial statistics' })
  async getFinancialStats(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminRefundGetFinancialStats({ ...query }));
  }

  @Get('get-pending-refunds')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all pending refund requests' })
  async getPendingRefunds(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminRefundGetPendingRefunds({ ...query }));
  }

  @Get('get-refund-details')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get refund details' })
  async getRefundDetails(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminRefundGetRefundDetails({ ...query }));
  }

  @Post('approve-refund')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Approve a refund request' })
  async approveRefund(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminRefundApproveRefund({ adminId, ...body }));
  }

  @Post('reject-refund')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reject a refund request' })
  async rejectRefund(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminRefundRejectRefund({ adminId, ...body }));
  }
}
