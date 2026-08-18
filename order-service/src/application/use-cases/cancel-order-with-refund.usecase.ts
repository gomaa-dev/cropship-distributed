import { Injectable, Logger } from '@nestjs/common';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

export interface CancelOrderWithRefundCommand {
  orderId: string;
  reason: string;
  actorId: string;
}

@Injectable()
export class CancelOrderWithRefundUseCase {
  private readonly logger = new Logger(CancelOrderWithRefundUseCase.name);

  constructor(private readonly orderRepository: IOrderRepository) {}

  async execute(command: CancelOrderWithRefundCommand): Promise<void> {
    const { orderId, reason, actorId } = command;
    this.logger.log({ orderId, actorId }, 'Cancelling order with refund');

    const order = await this.orderRepository.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ id: orderId });

    const refundAmount = order.paidAmount;
    
    if (refundAmount.isZero()) {
       this.logger.log({ orderId }, 'No amount paid, performing normal cancellation');
       order.cancel(reason, actorId);
    } else {
       // SLA: Expected timeframe for refund
       const expectedTimeframe = '5-10 business days'; 
       order.initiateRefund(refundAmount, expectedTimeframe, actorId);
    }

    await this.orderRepository.save(order);
    this.logger.log({ orderId }, 'Order cancellation/refund processed');
  }
}


