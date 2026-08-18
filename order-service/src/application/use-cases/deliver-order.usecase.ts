import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { DeliverOrderCommand } from '../commands/deliver-order.command';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class DeliverOrderUseCase {
  private readonly logger = new Logger(DeliverOrderUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: DeliverOrderCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId, actorId: command.actorId }, 'Delivering order');
    const order = await this.orderRepository.findById(OrderId.fromString(command.orderId));
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    order.deliver(command.actorId ?? undefined);

    await this.orderRepository.save(order);
  }
}


