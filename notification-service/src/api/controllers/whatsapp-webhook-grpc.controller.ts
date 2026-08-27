import { Controller, ForbiddenException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { HandleWhatsAppWebhookUseCase } from '../../application/use-cases/handle-whatsapp-webhook.use-case';
import { GrpcMethod } from '@nestjs/microservices';

export interface WhatsAppVerifyPayload {
  mode?: string;
  token?: string;
  challenge?: string;
}

export interface WhatsAppWebhookPayload {
  body?: any;
  signature?: string;
  rawBody?: string;
}

@Controller()
export class WhatsAppWebhookGrpcController {
  private readonly logger = new Logger(WhatsAppWebhookGrpcController.name);
  private readonly verifyToken: string;
  private readonly appSecret: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly handleWebhookUseCase: HandleWhatsAppWebhookUseCase,
  ) {
    this.verifyToken = this.configService.get<string>('WHATSAPP_WEBHOOK_VERIFY_TOKEN') || '';
    this.appSecret = this.configService.get<string>('WHATSAPP_APP_SECRET') || '';
    if (!this.verifyToken || !this.appSecret) {
      this.logger.warn('WhatsApp webhook endpoint is not fully configured (missing WHATSAPP_WEBHOOK_VERIFY_TOKEN or WHATSAPP_APP_SECRET). Webhook events will fail verification.');
    }
  }

  @GrpcMethod('NotificationService', 'WhatsappWebhookVerify')
  verify(data: WhatsAppVerifyPayload) {
    const { mode, token, challenge } = data || {};

    this.logger.log({ mode, token }, `Received WhatsApp verification request: mode=${mode}, token=${token}`);

    if (!this.verifyToken) {
      throw new ForbiddenException('WhatsApp webhook verification is not configured');
    }

    if (mode === 'subscribe' && token === this.verifyToken) {
      this.logger.log('WhatsApp webhook verified successfully');
      return challenge;
    }

    this.logger.warn('WhatsApp webhook verification failed: Token mismatch');
    throw new ForbiddenException('Verification token mismatch');
  }

  @GrpcMethod('NotificationService', 'WhatsappWebhookHandleWebhook')
  async handleWebhook(data: WhatsAppWebhookPayload) {
    const body = data?.body || data;
    const signature = data?.signature;
    const rawBody = data?.rawBody || (typeof body === 'string' ? body : JSON.stringify(body));

    if (!this.appSecret) {
      throw new ForbiddenException('WhatsApp webhook signature verification is not configured');
    }

    if (!signature) {
      this.logger.warn('WhatsApp webhook received without signature');
      throw new ForbiddenException('Missing signature');
    }

    if (!this.verifySignature(signature, rawBody)) {
      this.logger.error('CRITICAL: Invalid WhatsApp webhook signature detected');
      throw new ForbiddenException('Invalid signature');
    }

    try {
      await this.handleWebhookUseCase.execute(body);
    } catch (error: any) {
      this.logger.error(
        {
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Error processing WhatsApp webhook',
      );
    }

    return { success: true };
  }

  private verifySignature(signature: string, rawBody: Buffer | string): boolean {
    try {
      if (!rawBody) return false;

      const hmac = crypto.createHmac('sha256', this.appSecret);
      const digest = 'sha256=' + hmac.update(rawBody).digest('hex');
      
      return crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(digest)
      );
    } catch (error: any) {
      this.logger.error(
        {
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Signature verification failed',
      );
      return false;
    }
  }
}
