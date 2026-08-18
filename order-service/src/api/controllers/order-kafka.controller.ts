import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { MarkPaymentReceivedUseCase, RejectRefundRequestUseCase, ApproveRefundRequestUseCase } from '../../application/use-cases/order-misc.use-cases';
import { OrderLifecycleUseCases } from '../../application/use-cases/order-lifecycle.use-cases';
import { CancelOrderUseCase } from '../../application/use-cases/cancel-order.use-case';

@Controller()
export class OrderKafkaController {
  constructor(
    private readonly markPaymentReceivedUseCase: MarkPaymentReceivedUseCase,
    private readonly cancelOrderUseCase: CancelOrderUseCase,
    private readonly orderLifecycleUseCases: OrderLifecycleUseCases,
    private readonly approveRefundRequestUseCase: ApproveRefundRequestUseCase,
  ) {}

  @EventPattern('cropship.payment.captured')
  async handlePaymentCaptured(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    try {
      await this.markPaymentReceivedUseCase.execute(payload.orderId, payload.paymentId || 'TX-KAFKA', 'ONLINE');
    } catch (err) {
      console.error(`Failed to handle payment captured for order ${payload.orderId}:`, err);
    }
  }

  @EventPattern('cropship.payment.failed')
  async handlePaymentFailed(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    try {
      await this.cancelOrderUseCase.execute(payload.orderId, 'Payment failed');
    } catch (err) {
      console.error(`Failed to handle payment failure cancellation for order ${payload.orderId}:`, err);
    }
  }

  @EventPattern('cropship.logistics.delivered')
  async handleLogisticsDelivered(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    try {
      await this.orderLifecycleUseCases.markAsDelivered(payload.orderId);
    } catch (err) {
      console.error(`Failed to mark order ${payload.orderId} as delivered:`, err);
    }
  }

  @EventPattern('cropship.payment.refund-completed')
  async handleRefundCompleted(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    try {
      await this.approveRefundRequestUseCase.execute(payload.refundId);
    } catch (err) {
      console.error(`Failed to handle refund completion for refund ${payload.refundId}:`, err);
    }
  }
}
