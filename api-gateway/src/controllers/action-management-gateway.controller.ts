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

interface ActionManagementServiceClient {
  actionManagementGetActions(data: any): Observable<any>;
}

@ApiTags('Admin / Admin Management')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('action-management')
export class ActionManagementGatewayController implements OnModuleInit {
  private service: ActionManagementServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<ActionManagementServiceClient>('AdminService');
  }

  @Get('get-actions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all admin actions with filters' })
  async getActions(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.actionManagementGetActions({ ...query }));
  }
}
