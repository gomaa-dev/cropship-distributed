import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface AdminSearchServiceClient {
  adminSearchSearchOrders(data: any): Observable<any>;
  adminSearchSearchCustomers(data: any): Observable<any>;
  adminSearchSearchSuppliers(data: any): Observable<any>;
  adminSearchGetAnalytics(data: any): Observable<any>;
}

@ApiTags('Admin Search')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-search')
export class AdminSearchGatewayController implements OnModuleInit {
  private service: AdminSearchServiceClient;

  constructor(@Inject('SEARCH_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminSearchServiceClient>('SearchService');
  }

  @Get('search-orders')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Search orders (admin)' })
  async searchOrders(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminSearchSearchOrders({ ...query }));
  }

  @Get('search-customers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Search customers (admin)' })
  async searchCustomers(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminSearchSearchCustomers({ ...query }));
  }

  @Get('search-suppliers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Search suppliers (admin)' })
  async searchSuppliers(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminSearchSearchSuppliers({ ...query }));
  }

  @Get('get-analytics')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get search analytics (admin)' })
  async getAnalytics(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminSearchGetAnalytics({ ...query }));
  }
}
