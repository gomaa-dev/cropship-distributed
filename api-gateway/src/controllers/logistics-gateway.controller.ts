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

interface LogisticsServiceClient {
  logisticsUpdateLocation(data: any): Observable<any>;
}

@ApiTags('Location')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('logistics')
export class LogisticsGatewayController implements OnModuleInit {
  private service: LogisticsServiceClient;

  constructor(@Inject('LOGISTICS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<LogisticsServiceClient>('LogisticsService');
  }

  @Put('update-location')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update driver real-time GPS location' })
  async updateLocation(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.logisticsUpdateLocation({ ...body }));
  }
}
