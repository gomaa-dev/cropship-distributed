import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface CustomerAddressServiceClient {
  customerAddressAddAddress(data: any): Observable<any>;
  customerAddressGetAddresses(data: any): Observable<any>;
  customerAddressGetAddress(data: any): Observable<any>;
  customerAddressUpdateAddress(data: any): Observable<any>;
  customerAddressRemoveAddress(data: any): Observable<any>;
  customerAddressSetDefaultAddress(data: any): Observable<any>;
}

@ApiTags('Customer Addresses')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('customer-address')
export class CustomerAddressGatewayController implements OnModuleInit {
  private service: CustomerAddressServiceClient;

  constructor(@Inject('CUSTOMER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<CustomerAddressServiceClient>('CustomerService');
  }

  @Post('add-address')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Add a new address' })
  async addAddress(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.customerAddressAddAddress({ userId, ...body }));
  }

  @Get('get-addresses')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all addresses' })
  async getAddresses(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.customerAddressGetAddresses({ userId, ...query }));
  }

  @Get('get-address')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get address by ID' })
  async getAddress(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.customerAddressGetAddress({ userId, ...query }));
  }

  @Put('update-address')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update address' })
  async updateAddress(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.customerAddressUpdateAddress({ userId, ...body }));
  }

  @Delete('remove-address')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove address' })
  async removeAddress(
    @User('userId') userId: string,
  ) {
    return lastValueFrom(this.service.customerAddressRemoveAddress({ userId }));
  }

  @Post('set-default-address')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set address as default' })
  async setDefaultAddress(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.customerAddressSetDefaultAddress({ userId, ...body }));
  }
}
