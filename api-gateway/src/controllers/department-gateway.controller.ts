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

interface DepartmentServiceClient {
  departmentCreate(data: any): Observable<any>;
  departmentList(data: any): Observable<any>;
  departmentUpdate(data: any): Observable<any>;
}

@ApiTags('Departments')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('department')
export class DepartmentGatewayController implements OnModuleInit {
  private service: DepartmentServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<DepartmentServiceClient>('AdminService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new department' })
  async create(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.departmentCreate({ ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all departments' })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.departmentList({ ...query }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update department details' })
  async update(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.departmentUpdate({ ...body }));
  }
}
