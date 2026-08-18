// @ts-nocheck
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { IStockAlertRepository } from '../../../domain/contracts/stock-alert.repository.interface';
import { Inject } from '@nestjs/common';

@Controller()
export class StockAlertConsumer {
  constructor(
    @Inject('IStockAlertRepository') private stockAlertRepo: IStockAlertRepository
  ) {}

  @MessagePattern('cropship.product.back-in-stock')
  async handleBackInStock(@Payload() message: any) {
    const alerts = await this.stockAlertRepo.findByProductId(message.productId);
    for (const alert of alerts) {
      alert.markAsNotified();
      await this.stockAlertRepo.save(alert);
      // trigger notification logic here
    }
  }
}

