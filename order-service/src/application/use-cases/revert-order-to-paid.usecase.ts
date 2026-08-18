import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

export interface RevertOrderToPaidCommand {
  orderId: string;
  actorId: string;
}

@Injectable()
export class RevertOrderToPaidUseCase {
  private readonly logger = new Logger(RevertOrderToPaidUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: RevertOrderToPaidCommand): Promise<void> {
    const { orderId, actorId } = command;
    this.logger.log({ orderId, actorId }, 'Reverting order to PAID status (Admin)');

    const order = await this.orderRepository.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ id: orderId });

    order.revertToPaid(actorId);

    await this.orderRepository.save(order);
    this.logger.log({ orderId }, 'Order successfully reverted to PAID status');
  }
}


