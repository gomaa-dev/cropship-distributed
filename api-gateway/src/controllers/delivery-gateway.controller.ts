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

interface DeliveryServiceClient {
  deliveryGetById(data: any): Observable<any>;
  deliveryGetByOrderId(data: any): Observable<any>;
  deliveryAssignDriver(data: any): Observable<any>;
  completeDelivery(data: any): Observable<any>;
  deliveryRecordAttempt(data: any): Observable<any>;
}

@ApiTags('Deliveries')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('delivery')
export class DeliveryGatewayController implements OnModuleInit {
  private service: DeliveryServiceClient;

  constructor(@Inject('LOGISTICS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<DeliveryServiceClient>('LogisticsService');
  }

  @Get('get-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get delivery details by ID' })
  async getById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.deliveryGetById({ ...query }));
  }

  @Get('get-by-order-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get delivery details by Order ID' })
  async getByOrderId(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.deliveryGetByOrderId({ ...query }));
  }

  @Post('assign-driver')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Manually assign a driver to an order' })
  async assignDriver(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.deliveryAssignDriver({ ...body }));
  }

  @Post('complete-delivery')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark a delivery as completed' })
  async completeDelivery(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.completeDelivery({ ...body }));
  }

  @Post('record-attempt')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Record a delivery attempt' })
  async recordAttempt(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.deliveryRecordAttempt({ ...body }));
  }
}
