import { Injectable, Inject } from '@nestjs/common';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OutboxService } from '../../shared/outbox/outbox.service';
import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class CancelOrderUseCase {
  constructor(
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async execute(orderId: string, reason: string): Promise<void> {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new OrderNotFoundException(orderId);

    order.cancel(reason);

    await this.orderRepo.save(order);

    for (const event of order.domainEvents) {
      await this.outboxService.persistEvent(event);
    }
    order.clearEvents();
  }
}

