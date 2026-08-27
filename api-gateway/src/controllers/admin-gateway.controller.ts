import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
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

interface AdminServiceClient {
  adminCreate(data: any): Observable<any>;
  adminList(data: any): Observable<any>;
  adminUpdate(data: any): Observable<any>;
}

@ApiTags('Departments')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin')
export class AdminGatewayController implements OnModuleInit {
  private service: AdminServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminServiceClient>('AdminService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new department' })
  async create(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminCreate({ ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all departments' })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminList({ ...query }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update department details' })
  async update(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminUpdate({ ...body }));
  }
}
