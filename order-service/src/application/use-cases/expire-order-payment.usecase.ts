import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderStatus } from '../../domain/enums/prisma-enums';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

@Injectable()
export class ExpireOrderPaymentUseCase {
  private readonly logger = new Logger(ExpireOrderPaymentUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(orderId: string): Promise<void> {
    this.logger.log({ orderId }, 'Expiring order payment (DISABLED - Paymob flow)');
    /*
    const order = await this.orderRepository.findById(OrderId.fromString(orderId));
    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }

    // Only expire if still in PENDING_PAYMENT
    if (order.status !== OrderStatus.PENDING_PAYMENT) {
      this.logger.log(`Order ${orderId} is not in PENDING_PAYMENT status (${order.status}), skipping expiry.`);
      return;
    }

    order.expirePayment('SYSTEM');

    await this.orderRepository.save(order);
    this.logger.log(`Order ${orderId} payment window expired and order cancelled.`);
    */
  }
}


