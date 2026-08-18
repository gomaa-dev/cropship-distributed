import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { SYSTEM_QUEUES } from '@shared/config/event-routing.config';
import { Queue } from 'bullmq';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
// import { GeneratePaymentLinkUseCase } from './generate-payment-link.usecase';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';
import { ConfirmOrderCommand } from '../commands/confirm-order.command';

import { PaymentMethod } from '../../domain/enums/prisma-enums';

@Injectable()
export class ConfirmOrderUseCase {
  private readonly logger = new Logger(ConfirmOrderUseCase.name);

  constructor(
    private readonly orderRepository: IOrderRepository,
    // private readonly generatePaymentLinkUseCase: GeneratePaymentLinkUseCase,
    @InjectQueue(SYSTEM_QUEUES.ORDER_EXPIRY) private readonly expiryQueue: Queue,
  ) {}

  async execute(command: ConfirmOrderCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId, actorId: command.actorId }, 'Confirming order (Admin)');
    const orderId = OrderId.fromString(command.orderId);
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    // [PAYMOB_DISABLED] - kept for rollback, do not remove
    // // 1. Generate Payment Link via Paymob QuickLinks
    // // This will update the order status to PENDING_PAYMENT and handle link details
    // await this.generatePaymentLinkUseCase.execute(command.orderId, command.actorId);
    
    // 1. Manually request payment (New Flow)
    // This will transition order to PENDING_PAYMENT and raise OrderConfirmedByAdminEvent
    const paymentMethod = command.paymentMethod ?? order.paymentMethod ?? PaymentMethod.FULL_PAYMENT;
    const depositPercentage = command.depositPercentage ?? order.depositPercentage ?? undefined;

    order.confirmByAdmin(
      command.actorId ?? 'SYSTEM',
      paymentMethod,
      depositPercentage,
    );
    await this.orderRepository.save(order);
    
    // 2. Schedule 24h expiry job
    const delay = 24 * 60 * 60 * 1000;
    await this.expiryQueue.add(
      'expire-order',
      { orderId: command.orderId },
      { 
        delay,
        jobId: `expiry-${command.orderId}`,
        removeOnComplete: true,
      }
    );

    this.logger.log({ orderId: command.orderId }, 'Order confirmed and expiry scheduled');
  }
}


