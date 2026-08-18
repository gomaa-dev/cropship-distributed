import { Injectable, Logger } from '@nestjs/common';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ShipOrderCommand } from '../commands/ship-order.command';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class ShipOrderUseCase {
  private readonly logger = new Logger(ShipOrderUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: ShipOrderCommand): Promise<void> {
    this.logger.log({ orderId: command.orderId, driverId: command.driverId }, 'Shipping order');
    const order = await this.orderRepository.findById(OrderId.fromString(command.orderId));
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    order.ship(
      DriverId.fromString(command.driverId),
      command.driverPhone,
      command.estimatedDelivery ?? undefined,
      command.actorId ?? undefined,
    );

    await this.orderRepository.save(order);
  }
}


