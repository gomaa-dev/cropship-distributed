import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ProcessPaymentSaga } from '../../application/sagas/process-payment.saga';
import { InitiateRefundUseCase } from '../../application/use-cases/refund.use-cases';

@Controller()
export class PaymentKafkaController {
  constructor(
    private readonly processPaymentSaga: ProcessPaymentSaga,
    private readonly initiateRefundUseCase: InitiateRefundUseCase,
  ) {}

  @EventPattern('cropship.order.created')
  async handleOrderCreated(@Payload() message: any) {
    await this.processPaymentSaga.execute(message.orderId, message.amount);
  }

  @EventPattern('cropship.order.refund-requested')
  async handleRefundRequested(@Payload() message: any) {
    await this.initiateRefundUseCase.execute(message);
  }
}
