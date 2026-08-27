import { Injectable, Inject } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { DriverId } from '@shared/domain/value-object/driver-id.vo';

@Injectable()
export class OrderLifecycleUseCases {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async markAsPaid(orderId: string, paymentDetails: any): Promise<void> {
    const order = await this.orderRepo.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ orderId });

    order.recordPaymentSuccess();
    await this.orderRepo.save(order);
    
    for (const event of order.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }

  async markAsShipped(orderId: string, trackingNumber: string): Promise<void> {
    const order = await this.orderRepo.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ orderId });

    order.ship(DriverId.fromString('system'), trackingNumber);
    await this.orderRepo.save(order);
    
    for (const event of order.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }

  async markAsDelivered(orderId: string): Promise<void> {
    const order = await this.orderRepo.findById(OrderId.fromString(orderId));
    if (!order) throw new OrderNotFoundException({ orderId });

    order.deliver();
    await this.orderRepo.save(order);
    
    for (const event of order.pullEvents()) {
      await this.outboxService.persistEvent(event);
    }
  }
}
