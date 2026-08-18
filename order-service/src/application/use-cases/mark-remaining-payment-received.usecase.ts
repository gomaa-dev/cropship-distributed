import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

export interface MarkRemainingPaymentReceivedCommand {
  orderId: string;
  actorId: string;
}

@Injectable()
export class MarkRemainingPaymentReceivedUseCase {
  private readonly logger = new Logger(MarkRemainingPaymentReceivedUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: MarkRemainingPaymentReceivedCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId, actorId: command.actorId }, 'Marking remaining payment received');
    
    const orderId = OrderId.fromString(command.orderId);
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    order.markRemainingReceived(command.actorId);

    await this.orderRepository.save(order);
    this.logger.log({ orderId: command.orderId }, 'Order marked as fully paid and moved to processing');
  }
}


