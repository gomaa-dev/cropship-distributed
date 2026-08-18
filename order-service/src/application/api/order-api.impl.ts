import { Injectable } from '@nestjs/common';
import { IOrderApi } from '@shared/api/order-api.interface';
import { ConfirmOrderUseCase } from '../use-cases/confirm-order.usecase';
// import { GeneratePaymentLinkUseCase } from '../use-cases/generate-payment-link.usecase';
import { ProcessOrderUseCase } from '../use-cases/process-order.usecase';
import { CancelOrderUseCase } from '../use-cases/cancel-order.usecase';
import { ShipOrderUseCase } from '../use-cases/ship-order.usecase';
import { DeliverOrderUseCase } from '../use-cases/deliver-order.usecase';
import { AddOrderNoteUseCase } from '../use-cases/add-order-note.usecase';
import { OrderQueryService } from '../queries/order.query-service';
import { ApproveRefundRequestUseCase } from '../use-cases/approve-refund-request.use-case';
import { RejectRefundRequestUseCase } from '../use-cases/reject-refund-request.use-case';
import { RetryRefundUseCase } from '../use-cases/retry-refund.use-case';
import { ConfirmOrderRequestDto as ConfirmOrderCommand, CancelOrderRequestDto as CancelOrderCommand, ApproveRefundRequestDto as ApproveRefundRequestCommand, RejectRefundRequestDto as RejectRefundRequestCommand, RetryRefundRequestDto as RetryRefundCommand, ShipOrderRequestDto as ShipOrderCommand, ProcessOrderRequestDto as ProcessOrderCommand, DeliverOrderRequestDto as DeliverOrderCommand } from '@shared/contracts/order/api/order-dtos';







import { CancelOrderWithRefundUseCase } from '../use-cases/cancel-order-with-refund.usecase';
import { ForfeitDepositUseCase } from '../use-cases/forfeit-deposit.usecase';
import { MarkRemainingPaymentReceivedUseCase } from '../use-cases/mark-remaining-payment-received.usecase';
import { MarkPaymentReceivedUseCase } from '../use-cases/mark-payment-received.usecase';
import { RevertOrderToPaidUseCase } from '../use-cases/revert-order-to-paid.usecase';
import { OrderListResponseDto } from '../../application/dtos/responses/order-list.response.dto';
import { PaymentMethod } from '@shared/contracts/order/api/order-dtos';

@Injectable()
export class OrderApi implements IOrderApi {
  constructor(
    private readonly confirmOrderUseCase: ConfirmOrderUseCase,
    // private readonly generatePaymentLinkUseCase: GeneratePaymentLinkUseCase,
    private readonly processOrderUseCase: ProcessOrderUseCase,
    private readonly cancelOrderUseCase: CancelOrderUseCase,
    private readonly cancelOrderWithRefundUseCase: CancelOrderWithRefundUseCase,
    private readonly shipOrderUseCase: ShipOrderUseCase,
    private readonly deliverOrderUseCase: DeliverOrderUseCase,
    private readonly markRemainingPaymentReceivedUseCase: MarkRemainingPaymentReceivedUseCase,
    private readonly markPaymentReceivedUseCase: MarkPaymentReceivedUseCase,
    private readonly revertOrderToPaidUseCase: RevertOrderToPaidUseCase,
    private readonly forfeitDepositUseCase: ForfeitDepositUseCase,
    private readonly addOrderNoteUseCase: AddOrderNoteUseCase,
    private readonly orderQueryService: OrderQueryService,
    private readonly approveRefundRequestUseCase: ApproveRefundRequestUseCase,
    private readonly rejectRefundRequestUseCase: RejectRefundRequestUseCase,
    private readonly retryRefundUseCase: RetryRefundUseCase,
  ) {}

  async confirmOrder(command: ConfirmOrderCommand): Promise<void> {
    await this.confirmOrderUseCase.execute(command);
  }

  async generatePaymentLink(orderId: string, actorId: string | null): Promise<{
    url: string;
    expiresAt: Date;
    attemptsUsed: number;
    attemptsRemaining: number;
  }> {
    // [PAYMOB_DISABLED]
    throw new Error('Paymob-based payment link generation is disabled. Use manual payment flow.');
    // return this.generatePaymentLinkUseCase.execute(orderId, actorId) as never;
  }

  async processOrder(command: ProcessOrderCommand): Promise<void> {
    await this.processOrderUseCase.execute(command);
  }

  async cancelOrder(command: CancelOrderCommand): Promise<void> {
    await this.cancelOrderUseCase.execute(command);
  }

  async cancelOrderWithRefund(orderId: string, reason: string, actorId: string): Promise<void> {
    await this.cancelOrderWithRefundUseCase.execute({ orderId, reason, actorId });
  }

  async shipOrder(command: ShipOrderCommand): Promise<void> {
    await this.shipOrderUseCase.execute(command);
  }

  async deliverOrder(command: DeliverOrderCommand): Promise<void> {
    await this.deliverOrderUseCase.execute(command);
  }

  async markRemainingPaymentReceived(orderId: string, actorId: string): Promise<void> {
    await this.markRemainingPaymentReceivedUseCase.execute({ orderId, actorId });
  }

  async markPaymentReceived(data: {
    orderId: string;
    amount?: number;
    method?: PaymentMethod;
    actorId: string;
  }): Promise<void> {
    await this.markPaymentReceivedUseCase.execute(data);
  }

  async revertToPaid(orderId: string, actorId: string): Promise<void> {
    await this.revertOrderToPaidUseCase.execute({ orderId, actorId });
  }

  async forfeitDeposit(orderId: string, actorId: string): Promise<void> {
    await this.forfeitDepositUseCase.execute({ orderId, actorId });
  }

  async addOrderNote(orderId: string, note: string, actorId: string): Promise<void> {
    await this.addOrderNoteUseCase.execute(orderId, note, actorId);
  }

  async findAll(filters: any, page?: number, limit?: number): Promise<OrderListResponseDto> {
    return this.orderQueryService.findAll(filters, page, limit);
  }

  async approveRefundRequest(command: ApproveRefundRequestCommand): Promise<void> {
    await this.approveRefundRequestUseCase.execute(command);
  }

  async rejectRefundRequest(command: RejectRefundRequestCommand): Promise<void> {
    await this.rejectRefundRequestUseCase.execute(command);
  }

  async retryRefund(command: RetryRefundCommand): Promise<void> {
    await this.retryRefundUseCase.execute(command.id, command.adminId);
  }
}




