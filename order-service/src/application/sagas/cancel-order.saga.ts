import { Injectable, Inject } from '@nestjs/common';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { IOrderRepository } from '../../domain/contracts/order.repository.interface';
import { ORDER_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class CancelOrderSaga {
  constructor(
    @Inject('PRODUCT_GRPC_SERVICE') private readonly productGrpcService: any,
    @Inject('PAYMENT_GRPC_SERVICE') private readonly paymentGrpcService: any,
    @Inject(ORDER_REPO_TOKEN) private readonly orderRepo: IOrderRepository,
    private readonly outboxService: OutboxService,
  ) {}

  async handleOrderCancelled(event: any): Promise<void> {
    const { orderId, items, paymentId } = event.payload;

    try {
      // Step 1: Release Inventory
      if (items && items.length > 0) {
        const releaseRequest = {
          orderId,
          items: items.map((i: any) => ({ productId: i.productId, quantity: i.quantity }))
        };
        await lastValueFrom(this.productGrpcService.releaseInventory(releaseRequest));
      }

      // Step 2: Refund Payment if applicable
      if (paymentId) {
        const refundRequest = {
          orderId,
          paymentId
        };
        await lastValueFrom(this.paymentGrpcService.refundPayment(refundRequest));
      }

    } catch (error) {
      console.error(`Failed to execute compensation for cancelled order ${orderId}`, error);
    }
  }
}

