import { Injectable } from '@nestjs/common';
import { Money } from '@shared/domain/value-object/money.vo';
import { OrderId } from '@order/domain/value-objects/order-id.vo';

import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { IRefundRequestRepository } from '../../domain/contracts/refund-request.repository.interface';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';
import {
  RefundRequestAlreadyPendingException,
  RefundRequestCustomerMismatchException,
} from '../../domain/exceptions/refund-request.exceptions';
import { RefundRequest } from '../../domain/aggregates/refund-request.entity';
import { SubmitRefundRequestCommand } from '../commands/submit-refund-request.command';

@Injectable()
export class SubmitRefundRequestUseCase {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly refundRepository: IRefundRequestRepository,
  ) {}

  async execute(command: SubmitRefundRequestCommand): Promise<RefundRequest> {
    const order = await this.orderRepository.findById(OrderId.fromString(command.orderId));
    if (!order) throw new OrderNotFoundException({ id: command.orderId });

    // 1. Ownership (Application/Security Level check)
    if (order.customerId.toString() !== command.customerId) {
      throw new RefundRequestCustomerMismatchException({
        orderId: command.orderId,
        customerId: command.customerId,
      });
    }

    // 2. State & Window (Domain Level checks) - logic now inside the Aggregate
    order.canBeRefunded();

    // 3. Balance (Domain Level)
    const requestAmount = Money.fromCents(command.amount, order.totalAmount.currency);
    order.validateRefundAmount(requestAmount);

    // 4. Persistence check (Infrastructure Level)
    const pending = await this.refundRepository.findPendingByOrderId(order.id);
    if (pending.length > 0)
      throw new RefundRequestAlreadyPendingException({ orderId: command.orderId });

    // 5. Creation
    const refundRequest = RefundRequest.create({
      orderId: command.orderId,
      orderNumber: order.orderNumber.toString(),
      userId: command.customerId,
      paymentId: command.paymentId,
      amount: requestAmount,
      reasonCategory: command.reasonCategory,
      reasonDetails: command.reasonDetails,
      requestedBy: command.customerId,
    });

    await this.refundRepository.save(refundRequest);
    return refundRequest;
  }
}


