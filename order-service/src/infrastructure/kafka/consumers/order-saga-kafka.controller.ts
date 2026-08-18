import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { CreateOrderSaga } from '../../../application/sagas/create-order.saga';
import { CancelOrderSaga } from '../../../application/sagas/cancel-order.saga';

@Controller()
export class OrderSagaKafkaController {
  private readonly logger = new Logger(OrderSagaKafkaController.name);

  constructor(
    private readonly createOrderSaga: CreateOrderSaga,
    private readonly cancelOrderSaga: CancelOrderSaga,
  ) {}

  @EventPattern('cropship.order.created')
  async handleOrderCreated(@Payload() message: any): Promise<void> {
    this.logger.log(`Invoking CreateOrderSaga for cropship.order.created: ${JSON.stringify(message)}`);
    await this.createOrderSaga.handleOrderCreated(message.value || message);
  }

  @EventPattern('cropship.order.cancelled')
  async handleOrderCancelled(@Payload() message: any): Promise<void> {
    this.logger.log(`Invoking CancelOrderSaga for cropship.order.cancelled: ${JSON.stringify(message)}`);
    await this.cancelOrderSaga.handleOrderCancelled(message.value || message);
  }
}
