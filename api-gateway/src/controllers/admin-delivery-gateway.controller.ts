import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Put,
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

interface AdminDeliveryServiceClient {
  adminDeliveryAssignDriver(data: any): Observable<any>;
  adminDeliveryUpdateDriverStatus(data: any): Observable<any>;
  adminDeliveryGetAllDrivers(data: any): Observable<any>;
}

@ApiTags('Admin / Logistics')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-delivery')
export class AdminDeliveryGatewayController implements OnModuleInit {
  private service: AdminDeliveryServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminDeliveryServiceClient>('AdminService');
  }

  @Post('assign-driver')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Manually assign a driver to an order' })
  async assignDriver(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminDeliveryAssignDriver({ ...body }));
  }

  @Put('update-driver-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update driver status manually' })
  async updateDriverStatus(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminDeliveryUpdateDriverStatus({ userId, ...body }));
  }

  @Get('get-all-drivers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all drivers' })
  async getAllDrivers(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminDeliveryGetAllDrivers({ ...query }));
  }
}
