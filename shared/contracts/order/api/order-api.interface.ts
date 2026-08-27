import { PaymentMethod, ConfirmOrderRequestDto, CancelOrderRequestDto, ApproveRefundRequestRequestDto, RejectRefundRequestRequestDto, RetryRefundRequestDto, ShipOrderRequestDto, ProcessOrderRequestDto, DeliverOrderRequestDto, OrderListResponseDto, OrderSnapshotDto } from './order-dtos';











export abstract class IOrderApi {
  abstract getOrderById(orderId: string): Promise<OrderSnapshotDto | null>;
  abstract confirmOrder(command: ConfirmOrderRequestDto): Promise<void>;
  abstract generatePaymentLink(orderId: string, actorId: string | null): Promise<{
    url: string;
    expiresAt: Date;
    attemptsUsed: number;
    attemptsRemaining: number;
  }>;
  abstract processOrder(command: ProcessOrderRequestDto): Promise<void>;
  abstract cancelOrder(command: CancelOrderRequestDto): Promise<void>;
  abstract cancelOrderWithRefund(orderId: string, reason: string, actorId: string): Promise<void>;
  abstract shipOrder(command: ShipOrderRequestDto): Promise<void>;
  abstract deliverOrder(command: DeliverOrderRequestDto): Promise<void>;
  abstract markRemainingPaymentReceived(orderId: string, actorId: string): Promise<void>;
  abstract markPaymentReceived(data: {
    orderId: string;
    amount?: number;
    method?: PaymentMethod;
    actorId: string;
  }): Promise<void>;
  abstract revertToPaid(orderId: string, actorId: string): Promise<void>;
  abstract forfeitDeposit(orderId: string, actorId: string): Promise<void>;
  abstract addOrderNote(orderId: string, note: string, actorId: string): Promise<void>;
  
  abstract findAll(filters: any, page?: number, limit?: number): Promise<OrderListResponseDto>;
  
  abstract approveRefundRequest(command: ApproveRefundRequestRequestDto): Promise<void>;
  abstract rejectRefundRequest(command: RejectRefundRequestRequestDto): Promise<void>;
  abstract retryRefund(command: RetryRefundRequestDto): Promise<void>;
}


