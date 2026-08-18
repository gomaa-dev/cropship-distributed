import { Injectable, Inject } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '../../shared/outbox/outbox.service';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class OrderLifecycleUseCases {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async markAsPaid(orderId: string, paymentDetails: any): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new OrderNotFoundException(orderId);

    order.markAsPaid(paymentDetails);
    await this.orderRepo.save(order);
    
    for (const event of order.domainEvents) {
      await this.outboxService.persistEvent(event);
    }
    order.clearEvents();
  }

  async markAsShipped(orderId: string, trackingNumber: string): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new OrderNotFoundException(orderId);

    order.markAsShipped(trackingNumber);
    await this.orderRepo.save(order);
    
    for (const event of order.domainEvents) {
      await this.outboxService.persistEvent(event);
    }
    order.clearEvents();
  }

  async markAsDelivered(orderId: string): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new OrderNotFoundException(orderId);

    order.markAsDelivered();
    await this.orderRepo.save(order);
    
    for (const event of order.domainEvents) {
      await this.outboxService.persistEvent(event);
    }
    order.clearEvents();
  }
}

