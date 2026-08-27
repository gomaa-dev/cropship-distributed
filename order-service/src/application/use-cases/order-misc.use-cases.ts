import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN, REFUND_REQUEST_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { IRefundRequestRepository } from '../../domain/contracts/refund-request.repository.interface';
import { Money } from '@shared/domain/value-object/money.vo';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { RefundRequestId } from '@shared/domain/value-object/refund-request-id.vo';
import { OutboxService } from '@shared/infra/outbox/outbox.service';

@Injectable()
export class AddOrderNoteUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
  ) {}

  async execute(orderId: string, text: string): Promise<void> {
    const order = await this.orderRepo.findById(OrderId.fromString(orderId));
    if (!order) throw new NotFoundException('Order not found');
    order.addNote(text);
    await this.orderRepo.save(order);
  }
}

@Injectable()
export class MarkPaymentReceivedUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(orderId: string, paymentId: string, method: string): Promise<void> {
    const order = await this.orderRepo.findById(OrderId.fromString(orderId));
    if (!order) throw new NotFoundException('Order not found');
    
    const amount = Money.fromCents(order.finalAmount.cents, 'EGP');
    order.recordPaymentSuccess(amount, 'system');
    await this.orderRepo.save(order);

    for (const event of order.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }
}

@Injectable()
export class SubmitRefundRequestUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(orderId: string, amountCents: number, reason: string): Promise<void> {
    const order = await this.orderRepo.findById(OrderId.fromString(orderId));
    if (!order) throw new NotFoundException('Order not found');
    
    order.requestRefund(Money.fromCents(amountCents, 'EGP'), reason);
    await this.orderRepo.save(order);

    for (const event of order.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }
}

@Injectable()
export class ApproveRefundRequestUseCase {
  constructor(
    @Inject(REFUND_REQUEST_REPO_TOKEN) private readonly refundRepo: IRefundRequestRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(refundId: string): Promise<void> {
    const req = await this.refundRepo.findById(RefundRequestId.fromString(refundId));
    if (!req) throw new NotFoundException('Refund request not found');

    req.approve({ adminId: 'system' });
    await this.refundRepo.save(req);

    for (const event of req.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }
}

@Injectable()
export class RejectRefundRequestUseCase {
  constructor(
    @Inject(REFUND_REQUEST_REPO_TOKEN) private readonly refundRepo: IRefundRequestRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(refundId: string, reason: string): Promise<void> {
    const req = await this.refundRepo.findById(RefundRequestId.fromString(refundId));
    if (!req) throw new NotFoundException('Refund request not found');

    req.reject({ adminId: 'system', reason });
    await this.refundRepo.save(req);

    for (const event of req.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }
}
