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
import { User } from '@shared/common/decorators/user.decorator';

interface NotificationSettingsServiceClient {
  notificationSettingsGetSettings(data: any): Observable<any>;
  notificationSettingsUpdateSettings(data: any): Observable<any>;
}

@ApiTags('NotificationSettings')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('notification-settings')
export class NotificationSettingsGatewayController implements OnModuleInit {
  private service: NotificationSettingsServiceClient;

  constructor(@Inject('NOTIFICATION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<NotificationSettingsServiceClient>('NotificationService');
  }

  @Get('get-settings')
  @HttpCode(HttpStatus.OK)
  async getSettings(
    @User('userId') userId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.notificationSettingsGetSettings({ userId, ...query }));
  }

  @Put('update-settings')
  @HttpCode(HttpStatus.OK)
  async updateSettings(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.notificationSettingsUpdateSettings({ userId, ...body }));
  }
}
