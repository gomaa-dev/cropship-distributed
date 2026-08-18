import { Controller, Logger, Inject } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { IOrderRepository } from '../../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../../domain/contracts/repository-tokens';
import { OutboxService } from '../../../shared/outbox/outbox.service';

@Controller()
export class OrderKafkaConsumer {
  private readonly logger = new Logger(OrderKafkaConsumer.name);

  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  @EventPattern('cropship.payment.succeeded')
  async handlePaymentSucceeded(@Payload() message: any): Promise<void> {
    this.logger.log(`Received payment.succeeded event: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    const orderId = payload.orderId;
    if (!orderId) return;

    const order = await this.orderRepo.findById(orderId);
    if (order) {
      order.markAsPaid();
      await this.orderRepo.save(order);
      for (const ev of order.domainEvents) {
        await this.outboxService.persistEvent(ev);
      }
      order.clearEvents();
    }
  }

  @EventPattern('cropship.payment.failed')
  async handlePaymentFailed(@Payload() message: any): Promise<void> {
    this.logger.log(`Received payment.failed event: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    const orderId = payload.orderId;
    if (!orderId) return;

    const order = await this.orderRepo.findById(orderId);
    if (order) {
      order.cancel('Payment failed');
      await this.orderRepo.save(order);
      for (const ev of order.domainEvents) {
        await this.outboxService.persistEvent(ev);
      }
      order.clearEvents();
    }
  }

  @EventPattern('cropship.delivery.assigned')
  async handleDeliveryAssigned(@Payload() message: any): Promise<void> {
    this.logger.log(`Received delivery.assigned event: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    const orderId = payload.orderId;
    if (!orderId) return;

    const order = await this.orderRepo.findById(orderId);
    if (order) {
      order.markAsShipped(payload.trackingNumber || payload.deliveryId || 'TRACK-1');
      await this.orderRepo.save(order);
      for (const ev of order.domainEvents) {
        await this.outboxService.persistEvent(ev);
      }
      order.clearEvents();
    }
  }

  @EventPattern('cropship.delivery.completed')
  async handleDeliveryCompleted(@Payload() message: any): Promise<void> {
    this.logger.log(`Received delivery.completed event: ${JSON.stringify(message)}`);
    const payload = message.value || message;
    const orderId = payload.orderId;
    if (!orderId) return;

    const order = await this.orderRepo.findById(orderId);
    if (order) {
      order.markAsDelivered();
      await this.orderRepo.save(order);
      for (const ev of order.domainEvents) {
        await this.outboxService.persistEvent(ev);
      }
      order.clearEvents();
    }
  }
}

