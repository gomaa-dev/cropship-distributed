import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { CreateCustomerUseCase } from '../../application/use-cases/customer.use-cases';

@Controller()
export class CustomerKafkaController {
  constructor(private readonly createCustomer: CreateCustomerUseCase) {}

  @EventPattern('cropship.user.registered')
  async handleUserRegistered(@Payload() message: any) {
    await this.createCustomer.execute(message);
  }

  @EventPattern('cropship.order.delivered')
  async handleOrderDelivered(@Payload() message: any) {
    // Loyalty points orchestration etc.
  }
}
