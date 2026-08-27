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

interface CustomerServiceClient {
  customerCreate(data: any): Observable<any>;
  customerFindById(data: any): Observable<any>;
}

@ApiTags('Customer')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('customer')
export class CustomerGatewayController implements OnModuleInit {
  private service: CustomerServiceClient;

  constructor(@Inject('CUSTOMER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<CustomerServiceClient>('CustomerService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Create a new customer',
    description: 'Creates a new customer with the provided information.',
  })
  async create(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.customerCreate({ userId, ...body }));
  }

  @Get('find-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get customer by ID',
    description: 'Retrieves a customer by its unique identifier.',
  })
  async findById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.customerFindById({ ...query }));
  }
}
