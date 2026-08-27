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

interface PromotionServiceClient {
  promotionList(data: any): Observable<any>;
  promotionGetHistory(data: any): Observable<any>;
  promotionCreate(data: any): Observable<any>;
  promotionUpdate(data: any): Observable<any>;
  promotionDeactivate(data: any): Observable<any>;
}

@ApiTags('Promo Codes')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('promotion')
export class PromotionGatewayController implements OnModuleInit {
  private service: PromotionServiceClient;

  constructor(@Inject('PROMOTION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<PromotionServiceClient>('PromotionService');
  }

  @Get('list')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List all promo codes' })
  async list(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.promotionList({ ...query }));
  }

  @Get('get-history')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get promo code usage history' })
  async getHistory(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.promotionGetHistory({ ...query }));
  }

  @Post('create')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create a new promo code' })
  async create(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.promotionCreate({ adminId, ...body }));
  }

  @Put('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update an existing promo code' })
  async update(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.promotionUpdate({ adminId, ...body }));
  }

  @Post('deactivate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deactivate a promo code' })
  async deactivate(
    @User('userId') adminId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.promotionDeactivate({ adminId, ...body }));
  }
}
