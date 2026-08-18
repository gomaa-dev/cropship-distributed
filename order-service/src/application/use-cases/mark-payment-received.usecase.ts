import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { PaymentMethod } from '@shared/contracts/order/api/order-dtos';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

export interface MarkPaymentReceivedCommand {
  orderId: string;
  amount?: number; // In cents
  method?: PaymentMethod;
  actorId: string;
}

@Injectable()
export class MarkPaymentReceivedUseCase {
  private readonly logger = new Logger(MarkPaymentReceivedUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: MarkPaymentReceivedCommand): Promise<void> {
    const { orderId, amount, method, actorId } = command;
    this.logger.log({ orderId, amount, actorId }, 'Recording manual payment receipt (Admin)');

    const order = await this.orderRepository.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ id: orderId });

    const paymentAmount = amount ? Money.fromCents(BigInt(amount), order.currency) : undefined;
    const paymentMethod = method || PaymentMethod.FULL_PAYMENT;

    order.recordPaymentSuccess(paymentAmount, actorId);

    await this.orderRepository.save(order);
    this.logger.log({ orderId }, 'Manual payment recorded successfully');
  }
}


