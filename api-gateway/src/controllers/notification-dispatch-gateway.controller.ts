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

interface NotificationDispatchServiceClient {
  notificationDispatchGetByCorrelation(data: any): Observable<any>;
  notificationDispatchGetById(data: any): Observable<any>;
}

@ApiTags('NotificationDispatch')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('notification-dispatch')
export class NotificationDispatchGatewayController implements OnModuleInit {
  private service: NotificationDispatchServiceClient;

  constructor(@Inject('NOTIFICATION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<NotificationDispatchServiceClient>('NotificationService');
  }

  @Get('get-by-correlation')
  @HttpCode(HttpStatus.OK)
  async getByCorrelation(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.notificationDispatchGetByCorrelation({ ...query }));
  }

  @Get('get-by-id')
  @HttpCode(HttpStatus.OK)
  async getById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.notificationDispatchGetById({ ...query }));
  }
}
