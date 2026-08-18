import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { Money } from '../../domain/value-objects/money.vo';
import { PaymentDetails } from '../../domain/value-objects/payment-details.vo';

@Injectable()
export class AddOrderNoteUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
  ) {}

  async execute(orderId: string, text: string): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new NotFoundException('Order not found');
    order.addNote(text);
    await this.orderRepo.save(order);
  }
}

@Injectable()
export class MarkPaymentReceivedUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
  ) {}

  async execute(orderId: string, paymentId: string, method: string): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new NotFoundException('Order not found');
    const paymentDetails = PaymentDetails.create(method, paymentId, 'CONFIRMED');
    order.pay(paymentDetails);
    order.status = 'PAID';
    await this.orderRepo.save(order);
  }
}

@Injectable()
export class SubmitRefundRequestUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
  ) {}

  async execute(orderId: string, amountCents: number, reason: string): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new NotFoundException('Order not found');
    order.requestRefund(Money.create(amountCents, 'EGP'), reason);
    await this.orderRepo.save(order);
  }
}

@Injectable()
export class ApproveRefundRequestUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
  ) {}

  async execute(refundId: string): Promise<void> {
    const order = await this.orderRepo.findByRefundId(refundId);
    if (!order) throw new NotFoundException('Refund request or order not found');

    const req = order.refundRequests.find(r => r.id === refundId);
    if (req) {
      req.status = 'APPROVED';
      order.status = 'REFUNDED';
      await this.orderRepo.save(order);
    }
  }
}

@Injectable()
export class RejectRefundRequestUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
  ) {}

  async execute(refundId: string, reason: string): Promise<void> {
    const order = await this.orderRepo.findByRefundId(refundId);
    if (!order) throw new NotFoundException('Refund request or order not found');

    const req = order.refundRequests.find(r => r.id === refundId);
    if (req) {
      req.status = 'REJECTED';
      await this.orderRepo.save(order);
    }
  }
}

