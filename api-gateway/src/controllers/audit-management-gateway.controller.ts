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
import { User } from '@shared/common/decorators/user.decorator';

interface AuditManagementServiceClient {
  auditManagementGetLogs(data: any): Observable<any>;
  auditManagementGetLogDetails(data: any): Observable<any>;
}

@ApiTags('Admin / Admin Management')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('audit-management')
export class AuditManagementGatewayController implements OnModuleInit {
  private service: AuditManagementServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AuditManagementServiceClient>('AdminService');
  }

  @Get('get-logs')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all admin audit logs' })
  async getLogs(
    @User('userId') adminId: string,
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.auditManagementGetLogs({ adminId, ...query }));
  }

  @Get('get-log-details')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get audit log details' })
  async getLogDetails(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.auditManagementGetLogDetails({ ...query }));
  }
}
