import { Injectable, Inject } from '@nestjs/common';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class CreateOrderSaga {
  constructor(
    @Inject('PRODUCT_GRPC_SERVICE') private readonly productGrpcService: any,
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async handleOrderCreated(event: any): Promise<void> {
    const { orderId, items } = event.payload;
    const oId = OrderId.fromString(orderId);

    try {
      // Step 1: Reserve Inventory
      const reserveRequest = {
        orderId,
        items: items.map((i: any) => ({ productId: i.productId, quantity: i.quantity }))
      };
      
      await lastValueFrom(this.productGrpcService.reserveInventory(reserveRequest));

      // If successful, update order status
      const order = await this.orderRepo.findById(oId);
      if (order) {
        order.addNote('Inventory reserved successfully', 'system');
        await this.orderRepo.save(order);
        for (const ev of order.pullEvents()) {
          await this.outboxService.persistEvent(ev);
        }
      }
      
    } catch (error) {
      // Compensation: Cancel order
      const order = await this.orderRepo.findById(oId);
      if (order) {
        order.cancel('Inventory reservation failed', 'system');
        await this.orderRepo.save(order);
        for (const ev of order.pullEvents()) {
          await this.outboxService.persistEvent(ev);
        }
      }
    }
  }
}
