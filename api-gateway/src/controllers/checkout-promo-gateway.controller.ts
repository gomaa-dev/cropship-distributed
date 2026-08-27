import {
  Controller,
  Inject,
  OnModuleInit,
  HttpCode,
  HttpStatus,
  UseGuards,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Observable, lastValueFrom } from 'rxjs';

import { AccessJwtAuthGuard } from '@shared/common/guards/access-jwt-auth.guard';
import { User } from '@shared/common/decorators/user.decorator';

interface CheckoutPromoServiceClient {
  checkoutPromoValidate(data: any): Observable<any>;
}

@ApiTags('Checkout Promotions')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('checkout-promo')
export class CheckoutPromoGatewayController implements OnModuleInit {
  private service: CheckoutPromoServiceClient;

  constructor(@Inject('PROMOTION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<CheckoutPromoServiceClient>('PromotionService');
  }

  @Post('validate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Validate a promo code at checkout' })
  async validate(
    @User('userId') userId: string,
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.checkoutPromoValidate({ userId, ...body }));
  }
}
