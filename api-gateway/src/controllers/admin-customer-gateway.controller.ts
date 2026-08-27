import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Get,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface AdminCustomerServiceClient {
  adminCustomerAwardLoyaltyPoints(data: any): Observable<any>;
  adminCustomerDeductLoyaltyPoints(data: any): Observable<any>;
  adminCustomerGetLoyaltyHistory(data: any): Observable<any>;
  adminCustomerChangeSubscription(data: any): Observable<any>;
  adminCustomerCancelSubscription(data: any): Observable<any>;
  adminCustomerChangeCustomerType(data: any): Observable<any>;
  adminCustomerGetAnalytics(data: any): Observable<any>;
  adminCustomerGetOrders(data: any): Observable<any>;
  adminCustomerGetSpendingPattern(data: any): Observable<any>;
  adminCustomerGetAddresses(data: any): Observable<any>;
}

@ApiTags('Admin / Customers')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-customer')
export class AdminCustomerGatewayController implements OnModuleInit {
  private service: AdminCustomerServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminCustomerServiceClient>('AdminService');
  }

  @Post('award-loyalty-points')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Award loyalty points to a customer' })
  async awardLoyaltyPoints(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminCustomerAwardLoyaltyPoints({ userId, ...body }));
  }

  @Post('deduct-loyalty-points')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deduct loyalty points from a customer' })
  async deductLoyaltyPoints(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminCustomerDeductLoyaltyPoints({ userId, ...body }));
  }

  @Get('get-loyalty-history')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get loyalty points transaction history' })
  async getLoyaltyHistory(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminCustomerGetLoyaltyHistory({ userId, ...query }));
  }

  @Post('change-subscription')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Change customer subscription plan' })
  async changeSubscription(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminCustomerChangeSubscription({ userId, ...body }));
  }

  @Post('cancel-subscription')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel customer subscription' })
  async cancelSubscription(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminCustomerCancelSubscription({ userId, ...body }));
  }

  @Post('change-customer-type')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Change customer type (CONSUMER/BUSINESS)' })
  async changeCustomerType(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminCustomerChangeCustomerType({ userId, ...body }));
  }

  @Get('get-analytics')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get customer analytics' })
  async getAnalytics(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminCustomerGetAnalytics({ userId, ...query }));
  }

  @Get('get-orders')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get customer order history' })
  async getOrders(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminCustomerGetOrders({ userId, ...query }));
  }

  @Get('get-spending-pattern')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get customer spending pattern' })
  async getSpendingPattern(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminCustomerGetSpendingPattern({ userId, ...query }));
  }

  @Get('get-addresses')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get customer addresses' })
  async getAddresses(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminCustomerGetAddresses({ userId, ...query }));
  }
}
