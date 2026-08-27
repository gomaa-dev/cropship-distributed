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

interface AdCarouselServiceClient {
  adCarouselGetCarousel(data: any): Observable<any>;
}

@ApiTags('Ads')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('ad-carousel')
export class AdCarouselGatewayController implements OnModuleInit {
  private service: AdCarouselServiceClient;

  constructor(@Inject('PROMOTION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<AdCarouselServiceClient>('PromotionService');
  }

  @Get('get-carousel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get active ad carousel images',
    description: 'Retrieves a list of active carousel ad images for the mobile app, ordered by displayOrder.',
  })
  async getCarousel(
    @Query() query: any,
  ) {
    return lastValueFrom(this.service.adCarouselGetCarousel({ ...query }));
  }
}
