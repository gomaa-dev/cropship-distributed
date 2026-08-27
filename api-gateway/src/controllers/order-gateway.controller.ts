import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Headers,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiHeader, ApiBody } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface OrderServiceClient {
  listOrders(data: any): Observable<any>;
  orderFindById(data: any): Observable<any>;
  orderCreate(data: any): Observable<any>;
  orderCancel(data: any): Observable<any>;
  reorder(data: any): Observable<any>;
}

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('orders')
export class OrderGatewayController implements OnModuleInit {
  private orderService: OrderServiceClient;

  constructor(@Inject('ORDER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.orderService = this.client.getService<OrderServiceClient>('OrderService');
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List customer orders' })
  async listOrders(
    @User('userId') userId: string,
    @Query('status') status?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return lastValueFrom(
      this.orderService.listOrders({
        userId,
        status,
        page: page ?? 1,
        limit: limit ?? 10,
      }),
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get order by ID' })
  async findById(
    @Param('id') id: string,
    @User('userId') userId: string,
  ) {
    return lastValueFrom(
      this.orderService.orderFindById({ userId, id }),
    );
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new order',
    description: 'Converts a shopping cart into an order. Requires an idempotency-key header.',
  })
  @ApiHeader({
    name: 'idempotency-key',
    required: true,
    description: 'Unique key to prevent duplicate orders.',
    schema: { type: 'string', example: '550e8400-e29b-41d4-a716-446655440000' },
  })
  async create(
    @User('userId') userId: string,
    @Body() body: { cartId: string; deliveryOptionId?: string; shippingAddressId?: string; notes?: string },
    @Headers('idempotency-key') idempotencyKey: string,
  ) {
    if (!idempotencyKey) {
      throw new BadRequestException('idempotency-key header is required');
    }

    return lastValueFrom(
      this.orderService.orderCreate({
        userId,
        idempotencyKey,
        ...body,
      }),
    );
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel order' })
  async cancel(
    @Param('id') id: string,
    @User('userId') userId: string,
    @Body() body: { reason?: string },
  ) {
    return lastValueFrom(
      this.orderService.orderCancel({
        userId,
        id,
        ...body,
      }),
    );
  }

  @Post(':id/reorder')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Re-order items from a previous order' })
  async reorder(
    @Param('id') id: string,
    @User('userId') userId: string,
    @Body() body: { overrides?: Record<string, number> },
  ) {
    return lastValueFrom(
      this.orderService.reorder({
        userId,
        id,
        ...body,
      }),
    );
  }
}
