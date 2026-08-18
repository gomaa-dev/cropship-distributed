import { Injectable, Logger } from '@nestjs/common';
import { KafkaEventEnvelope } from '../shared/kafka/kafka-event.envelope';

export enum CheckoutSagaState {
  STARTED = 'STARTED',
  ORDER_CREATED = 'ORDER_CREATED',
  PAYMENT_PROCESSED = 'PAYMENT_PROCESSED',
  STOCK_RESERVED = 'STOCK_RESERVED',
  COMPLETED = 'COMPLETED',
  COMPENSATING_PAYMENT = 'COMPENSATING_PAYMENT',
  COMPENSATING_ORDER = 'COMPENSATING_ORDER',
  FAILED = 'FAILED',
}

@Injectable()
export class CreateOrderSagaOrchestrator {
  private readonly logger = new Logger(CreateOrderSagaOrchestrator.name);
  private sagaStore = new Map<string, { sagaId: string; orderId: string; state: CheckoutSagaState; attempts: number }>();

  public startSaga(orderId: string): string {
    const sagaId = `saga-${orderId}`;
    this.sagaStore.set(sagaId, {
      sagaId,
      orderId,
      state: CheckoutSagaState.ORDER_CREATED,
      attempts: 0,
    });
    this.logger.log(`[SAGA STARTED] Saga ${sagaId} initiated for Order ${orderId}`);
    return sagaId;
  }

  public handlePaymentSuccess(orderId: string): void {
    const saga = this.sagaStore.get(`saga-${orderId}`);
    if (saga) {
      saga.state = CheckoutSagaState.PAYMENT_PROCESSED;
      this.logger.log(`[SAGA STEP] Payment processed for Order ${orderId}. Requesting stock reservation.`);
    }
  }

  public handlePaymentFailed(orderId: string, reason: string): void {
    this.logger.warn(`[SAGA COMPENSATE] Payment failed for Order ${orderId} due to: ${reason}. Executing compensation: CANCEL ORDER.`);
    const saga = this.sagaStore.get(`saga-${orderId}`);
    if (saga) {
      saga.state = CheckoutSagaState.COMPENSATING_ORDER;
      // Trigger Compensating Event: cropship.order.cancelled
      this.compensateOrder(orderId, reason);
    }
  }

  public handleStockReservationFailed(orderId: string, productId: string): void {
    this.logger.error(`[SAGA COMPENSATE] Stock reservation failed for Product ${productId} in Order ${orderId}. Executing multi-service compensation: REFUND PAYMENT & CANCEL ORDER.`);
    const saga = this.sagaStore.get(`saga-${orderId}`);
    if (saga) {
      saga.state = CheckoutSagaState.COMPENSATING_PAYMENT;
      // 1. Compensating Command: Refund Payment
      this.refundPayment(orderId);
      // 2. Compensating Command: Cancel Order
      this.compensateOrder(orderId, 'Insufficient inventory');
    }
  }

  private refundPayment(orderId: string): void {
    this.logger.warn(`[SAGA COMPENSATING ACTION] Emitting cropship.payment.refund_requested for Order ${orderId}`);
  }

  private compensateOrder(orderId: string, reason: string): void {
    this.logger.warn(`[SAGA COMPENSATING ACTION] Emitting cropship.order.cancelled for Order ${orderId}`);
  }
}
