import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Put,
  Body,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface LocationServiceClient {
  updateLocation(data: any): Observable<any>;
}

@ApiTags('Location')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('location')
export class LocationGatewayController implements OnModuleInit {
  private service: LocationServiceClient;

  constructor(@Inject('LOGISTICS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<LocationServiceClient>('LogisticsService');
  }

  @Put('update-location')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update driver real-time GPS location' })
  async updateLocation(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.updateLocation({ ...body }));
  }
}
