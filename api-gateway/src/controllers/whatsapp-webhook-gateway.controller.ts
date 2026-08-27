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

interface WhatsappWebhookServiceClient {
  whatsappWebhookVerify(data: any): Observable<any>;
  whatsappWebhookHandleWebhook(data: any): Observable<any>;
}

@ApiTags('Notification Webhooks')
@ApiBearerAuth()
@UseGuards(AccessJwtAuthGuard)
@Controller('whatsapp-webhook')
export class WhatsappWebhookGatewayController implements OnModuleInit {
  private service: WhatsappWebhookServiceClient;

  constructor(@Inject('NOTIFICATION_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.service = this.client.getService<WhatsappWebhookServiceClient>('NotificationService');
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Meta WhatsApp webhook verification' })
  async verify(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.whatsappWebhookVerify({ ...body }));
  }

  @Post('handle-webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Handle WhatsApp status updates' })
  async handleWebhook(
    @Body() body: any,
  ) {
    return lastValueFrom(this.service.whatsappWebhookHandleWebhook({ ...body }));
  }
}
