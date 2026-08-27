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

interface AdminDlqServiceClient {
  adminDlqGetOutboxDlq(data: any): Observable<any>;
  adminDlqGetAuditDlq(data: any): Observable<any>;
  adminDlqGetNotificationDlq(data: any): Observable<any>;
}

@ApiTags('Admin / DLQ Console')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-dlq')
export class AdminDlqGatewayController implements OnModuleInit {
  private service: AdminDlqServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminDlqServiceClient>('AdminService');
  }

  @Get('get-outbox-dlq')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get outbox DLQ logs' })
  async getOutboxDlq(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminDlqGetOutboxDlq({ ...query }));
  }

  @Get('get-audit-dlq')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get audit DLQ logs' })
  async getAuditDlq(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminDlqGetAuditDlq({ ...query }));
  }

  @Get('get-notification-dlq')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get notification DLQ logs' })
  async getNotificationDlq(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminDlqGetNotificationDlq({ ...query }));
  }
}
