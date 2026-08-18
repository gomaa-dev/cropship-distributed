import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ICustomerApi } from '@shared/contracts/customer/api/customer-api.interface';
import { IPaymentRepository } from 'src/modules/payment/internal/domain/contracts/payment.repository.interface';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';

@Injectable()
export class GeneratePaymentLinkUseCase {
  private readonly logger = new Logger(GeneratePaymentLinkUseCase.name);

  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly paymentRepository: IPaymentRepository,
    private readonly customerApi: ICustomerApi,
    private readonly configService: ConfigService,
  ) {}

  async execute(orderId: string, actorId: string | null) {
    this.logger.log({ orderId, actorId }, 'Generating local payment link (DISABLED - Paymob flow)');
    throw new Error('Paymob-based payment link generation is disabled. Use manual payment flow.');
  }
}




