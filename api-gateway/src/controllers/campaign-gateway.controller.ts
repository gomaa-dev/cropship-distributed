import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Post,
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

interface CampaignServiceClient {
  campaignList(data: any): Observable<any>;
  campaignGetById(data: any): Observable<any>;
  campaignGetAnalytics(data: any): Observable<any>;
  campaignCreate(data: any): Observable<any>;
  campaignUpdate(data: any): Observable<any>;
  campaignPublish(data: any): Observable<any>;
  campaignPause(data: any): Observable<any>;
  campaignResume(data: any): Observable<any>;
  campaignCancel(data: any): Observable<any>;
}

@ApiTags('Marketing Campaigns')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('campaign')
export class CampaignGatewayController implements OnModuleInit {
  private service: CampaignServiceClient;

  constructor(@Inject('PROMOTION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<CampaignServiceClient>('PromotionService');
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all promotional campaigns' })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.campaignList({ ...query }));
  }

  @Get('get-by-id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get campaign details by ID' })
  async getById(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.campaignGetById({ ...query }));
  }

  @Get('get-analytics')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get campaign performance analytics' })
  async getAnalytics(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.campaignGetAnalytics({ ...query }));
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new promotional campaign' })
  async create(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.campaignCreate({ adminId, ...body }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update an existing campaign' })
  async update(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.campaignUpdate({ adminId, ...body }));
  }

  @Post('publish')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Publish a draft campaign' })
  async publish(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.campaignPublish({ adminId, ...body }));
  }

  @Post('pause')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Pause an active campaign' })
  async pause(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.campaignPause({ ...body }));
  }

  @Post('resume')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Resume a paused campaign' })
  async resume(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.campaignResume({ ...body }));
  }

  @Post('cancel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel a campaign' })
  async cancel(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.campaignCancel({ adminId, ...body }));
  }
}
