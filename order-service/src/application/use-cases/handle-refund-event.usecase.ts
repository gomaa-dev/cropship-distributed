import { Injectable } from '@nestjs/common';
import { Money } from '@shared/domain/value-object/money.vo';
import { RefundRequestId } from '@order/domain/value-objects/refund-request-id.vo';
import { OrderId } from '@order/domain/value-objects/order-id.vo';
import { IRefundRequestRepository } from '../../domain/contracts/refund-request.repository.interface';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { RefundRequestNotFoundException } from '../../domain/exceptions/order.exceptions';

export interface HandleRefundEventCommand {
  readonly eventName: string;
  readonly payload: any;
}

@Injectable()
export class HandleRefundEventUseCase {
  constructor(
    private readonly refundRepository: IRefundRequestRepository,
    private readonly orderRepository: IOrderRepository,
  ) {}

  async execute(command: HandleRefundEventCommand): Promise<void> {
    const { eventName, payload } = command;
    const refundRequestId = RefundRequestId.fromString(payload.refundRequestId);
    const refundRequest = await this.refundRepository.findById(refundRequestId);

    if (!refundRequest) {
      throw new RefundRequestNotFoundException({ id: payload.refundRequestId });
    }

    if (eventName === 'RefundCompleted') {
      refundRequest.markCompleted();
      await this.refundRepository.save(refundRequest);
      
      const orderIdStr = refundRequest.toObject().orderId;
      const orderId = OrderId.fromString(orderIdStr);
      const order = await this.orderRepository.findById(orderId);
      if (order) {
        const amount = Money.fromCents(BigInt(payload.amount), payload.currency);
        order.recordRefund(amount, 'system');
        await this.orderRepository.save(order);
      }
    } else if (eventName === 'RefundFailed') {
      if (payload.isPermanent) {
        refundRequest.markFailed();
        await this.refundRepository.save(refundRequest);
      }
    }
  }
}


