import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Put,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface DriverServiceClient {
  driverListAvailable(data: any): Observable<any>;
  driverGetById(data: any): Observable<any>;
  driverUpdateStatus(data: any): Observable<any>;
}

@ApiTags('Drivers')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('driver')
export class DriverGatewayController implements OnModuleInit {
  private service: DriverServiceClient;

  constructor(@Inject('LOGISTICS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<DriverServiceClient>('LogisticsService');
  }

  @Get('list-available')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all available drivers' })
  async listAvailable(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.driverListAvailable({ ...query }));
  }

  @Get('get-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get driver details by ID' })
  async getById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.driverGetById({ ...query }));
  }

  @Put('update-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update driver availability status' })
  async updateStatus(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.driverUpdateStatus({ ...body }));
  }
}
