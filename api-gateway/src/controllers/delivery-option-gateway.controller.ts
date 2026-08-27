import {
  Controller,
  Get,
  Put,
  Body,
  Param,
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
import { Public } from '@shared/common/decorators/is-public.decorator';

interface DeliveryOptionServiceClient {
  deliveryOptionGetActiveOptions(data: any): Observable<any>;
  deliveryOptionGetAllOptions(data: any): Observable<any>;
  deliveryOptionUpdateOption(data: any): Observable<any>;
}

@ApiTags('Delivery Options')
@ApiBearerAuth()
@Controller('delivery-options')
export class DeliveryOptionGatewayController implements OnModuleInit {
  private orderService: DeliveryOptionServiceClient;

  constructor(@Inject('ORDER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.orderService = this.client.getService<DeliveryOptionServiceClient>('OrderService');
  }

  @Get()
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List active delivery options for checkout' })
  async getActiveOptions() {
    return lastValueFrom(
      this.orderService.deliveryOptionGetActiveOptions({}),
    );
  }

  @Get('all')
  @UseGuards(AccessJwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all delivery options (admin)' })
  async getAllOptions() {
    return lastValueFrom(
      this.orderService.deliveryOptionGetAllOptions({}),
    );
  }

  @Put(':id')
  @UseGuards(AccessJwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update a delivery option config (admin)' })
  async updateOption(
    @Param('id') id: string,
    @Body() body: { name?: string; description?: string; baseFee?: number; isActive?: boolean },
  ) {
    return lastValueFrom(
      this.orderService.deliveryOptionUpdateOption({ id, ...body }),
    );
  }
}
