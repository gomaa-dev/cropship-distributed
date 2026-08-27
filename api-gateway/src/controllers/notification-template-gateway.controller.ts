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
  Delete,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface NotificationTemplateServiceClient {
  notificationTemplateCreate(data: any): Observable<any>;
  notificationTemplateUpdate(data: any): Observable<any>;
  notificationTemplateList(data: any): Observable<any>;
  notificationTemplateGetByEvent(data: any): Observable<any>;
  notificationTemplateDelete(data: any): Observable<any>;
}

@ApiTags('NotificationTemplate')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('notification-template')
export class NotificationTemplateGatewayController implements OnModuleInit {
  private service: NotificationTemplateServiceClient;

  constructor(@Inject('NOTIFICATION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<NotificationTemplateServiceClient>('NotificationService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  async create(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.notificationTemplateCreate({ ...body }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  async update(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.notificationTemplateUpdate({ ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.notificationTemplateList({ ...query }));
  }

  @Get('get-by-event')
  @HttpCode(HttpStatus.OK)
  async getByEvent(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.notificationTemplateGetByEvent({ ...query }));
  }

  @Delete('delete')
  @HttpCode(HttpStatus.OK)
  async delete(
  ) {
    return lastValueFrom(this.service.notificationTemplateDelete({}));
  }
}
