import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ProcessOrderCommand } from '../commands/process-order.command';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class ProcessOrderUseCase {
  private readonly logger = new Logger(ProcessOrderUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: ProcessOrderCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId }, 'Processing order');
    const order = await this.orderRepository.findById(OrderId.fromString(command.orderId));
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    order.process(command.actorId);

    await this.orderRepository.save(order);
  }
}


