import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { CancelOrderCommand } from '../commands/cancel-order.command';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class CancelOrderUseCase {
  private readonly logger = new Logger(CancelOrderUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: CancelOrderCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId, actorId: command.actorId }, 'Cancelling order');
    const order = await this.orderRepository.findById(OrderId.fromString(command.orderId));
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    order.cancel(command.reason, command.actorId ?? undefined);

    await this.orderRepository.save(order);
  }
}


