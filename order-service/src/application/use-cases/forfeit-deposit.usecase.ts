import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

export interface ForfeitDepositCommand {
  orderId: string;
  actorId: string;
}

@Injectable()
export class ForfeitDepositUseCase {
  private readonly logger = new Logger(ForfeitDepositUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: ForfeitDepositCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId, actorId: command.actorId }, 'Forfeiting deposit');
    
    const orderId = OrderId.fromString(command.orderId);
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    order.forfeitDeposit(command.actorId);

    await this.orderRepository.save(order);
    this.logger.log({ orderId: command.orderId }, 'Deposit forfeited and order completed');
  }
}


