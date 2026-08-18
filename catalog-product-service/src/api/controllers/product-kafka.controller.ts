import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ReleaseStockUseCase } from '../../application/use-cases/stock.use-cases';

@Controller()
export class ProductKafkaController {
  constructor(private readonly releaseStockUseCase: ReleaseStockUseCase) {}

  @EventPattern('cropship.order.cancelled')
  async handleOrderCancelled(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    const items = payload.items || [];
    for (const item of items) {
      try {
        await this.releaseStockUseCase.execute(
          item.productId,
          item.quantity,
          payload.orderId || 'SYSTEM',
          'ORDER_CANCELLED_HANDLER'
        );
      } catch (error) {
        console.error(`Failed to release stock for product ${item.productId} on order cancel:`, error);
      }
    }
  }
}
