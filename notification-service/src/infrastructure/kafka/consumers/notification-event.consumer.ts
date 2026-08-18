import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { CreateNotificationDispatchUseCase } from '../../../application/use-cases/dispatch.use-cases';

@Controller()
export class NotificationEventConsumer {
  private readonly logger = new Logger(NotificationEventConsumer.name);

  constructor(
    private readonly createDispatchUseCase: CreateNotificationDispatchUseCase,
  ) {}

  @EventPattern('cropship.order.created')
  async handleOrderCreated(@Payload() message: any): Promise<void> {
    this.logger.log(`Received order.created event for notification: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    await this.createDispatchUseCase.execute({
      templateId: 'tpl-order-created',
      userId: payload.userId || payload.customerId || 'system',
      eventId: message.eventId || payload.id || 'evt-1',
      aggregateId: payload.orderId || payload.id || 'agg-1',
      idempotencyKey: `notif:order.created:${payload.orderId || payload.id}`,
      correlationId: message.correlationId || 'corr-1',
      eventPayload: payload,
      priority: 'HIGH',
    });
  }

  @EventPattern('cropship.payment.succeeded')
  async handlePaymentSucceeded(@Payload() message: any): Promise<void> {
    this.logger.log(`Received payment.succeeded event for notification: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    await this.createDispatchUseCase.execute({
      templateId: 'tpl-payment-succeeded',
      userId: payload.userId || 'system',
      eventId: message.eventId || payload.id || 'evt-2',
      aggregateId: payload.paymentId || payload.id || 'agg-2',
      idempotencyKey: `notif:payment.succeeded:${payload.paymentId || payload.id}`,
      correlationId: message.correlationId || 'corr-2',
      eventPayload: payload,
      priority: 'HIGH',
    });
  }

  @EventPattern('cropship.payment.failed')
  async handlePaymentFailed(@Payload() message: any): Promise<void> {
    this.logger.log(`Received payment.failed event for notification: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    await this.createDispatchUseCase.execute({
      templateId: 'tpl-payment-failed',
      userId: payload.userId || 'system',
      eventId: message.eventId || payload.id || 'evt-3',
      aggregateId: payload.paymentId || payload.id || 'agg-3',
      idempotencyKey: `notif:payment.failed:${payload.paymentId || payload.id}`,
      correlationId: message.correlationId || 'corr-3',
      eventPayload: payload,
      priority: 'HIGH',
    });
  }

  @EventPattern('cropship.delivery.shipped')
  async handleDeliveryShipped(@Payload() message: any): Promise<void> {
    this.logger.log(`Received delivery.shipped event for notification: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    await this.createDispatchUseCase.execute({
      templateId: 'tpl-delivery-shipped',
      userId: payload.userId || 'system',
      eventId: message.eventId || payload.id || 'evt-4',
      aggregateId: payload.deliveryId || payload.id || 'agg-4',
      idempotencyKey: `notif:delivery.shipped:${payload.deliveryId || payload.id}`,
      correlationId: message.correlationId || 'corr-4',
      eventPayload: payload,
      priority: 'MEDIUM',
    });
  }
}
