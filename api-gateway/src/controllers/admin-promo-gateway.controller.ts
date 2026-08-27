import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Post,
  Body,
  Query,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface AdminPromoServiceClient {
  adminPromoGetCampaigns(data: any): Observable<any>;
  adminPromoCreateCampaign(data: any): Observable<any>;
  adminPromoPublishCampaign(data: any): Observable<any>;
  adminPromoPauseCampaign(data: any): Observable<any>;
  adminPromoGetPromoCodes(data: any): Observable<any>;
  adminPromoCreatePromoCode(data: any): Observable<any>;
  adminPromoDeactivatePromoCode(data: any): Observable<any>;
}

@ApiTags('Admin / Promotions & Campaigns')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('admin-promo')
export class AdminPromoGatewayController implements OnModuleInit {
  private service: AdminPromoServiceClient;

  constructor(@Inject('ADMIN_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdminPromoServiceClient>('AdminService');
  }

  @Get('get-campaigns')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all marketing campaigns' })
  async getCampaigns(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminPromoGetCampaigns({ ...query }));
  }

  @Post('create-campaign')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new campaign' })
  async createCampaign(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminPromoCreateCampaign({ adminId, ...body }));
  }

  @Post('publish-campaign')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Publish a campaign' })
  async publishCampaign(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminPromoPublishCampaign({ adminId, ...body }));
  }

  @Post('pause-campaign')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Pause a campaign' })
  async pauseCampaign(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminPromoPauseCampaign({ ...body }));
  }

  @Get('get-promo-codes')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all promo codes' })
  async getPromoCodes(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adminPromoGetPromoCodes({ ...query }));
  }

  @Post('create-promo-code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new promo code' })
  async createPromoCode(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminPromoCreatePromoCode({ adminId, ...body }));
  }

  @Post('deactivate-promo-code')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deactivate a promo code' })
  async deactivatePromoCode(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.adminPromoDeactivatePromoCode({ adminId, ...body }));
  }
}
