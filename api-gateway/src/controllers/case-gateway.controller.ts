import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Get,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';

interface CaseServiceClient {
  caseCreate(data: any): Observable<any>;
  caseList(data: any): Observable<any>;
  caseGetById(data: any): Observable<any>;
  caseAssign(data: any): Observable<any>;
  caseTransitionStatus(data: any): Observable<any>;
  caseAddComment(data: any): Observable<any>;
  caseResolve(data: any): Observable<any>;
  caseEscalate(data: any): Observable<any>;
}

@ApiTags('Cases')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('case')
export class CaseGatewayController implements OnModuleInit {
  private service: CaseServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<CaseServiceClient>('AdminService');
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new support case' })
  async create(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.caseCreate({ ...body }));
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Search and list cases' })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.caseList({ ...query }));
  }

  @Get('get-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get case by ID' })
  async getById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.caseGetById({ ...query }));
  }

  @Post('assign')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Assign case to an admin' })
  async assign(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.caseAssign({ ...body }));
  }

  @Post('transition-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transition case status' })
  async transitionStatus(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.caseTransitionStatus({ ...body }));
  }

  @Post('add-comment')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Add comment to case' })
  async addComment(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.caseAddComment({ ...body }));
  }

  @Post('resolve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark case as resolved' })
  async resolve(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.caseResolve({ ...body }));
  }

  @Post('escalate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Escalate case to another admin' })
  async escalate(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.caseEscalate({ ...body }));
  }
}
