import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class AddOrderNoteUseCase {
  private readonly logger = new Logger(AddOrderNoteUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(orderId: string, note: string, actorId: string): Promise<void> {
    this.logger.log({ orderId, actorId }, 'Adding note to order');
    const order = await this.orderRepository.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ id: orderId });

    order.addNote(note, actorId);

    await this.orderRepository.save(order);
  }
}


