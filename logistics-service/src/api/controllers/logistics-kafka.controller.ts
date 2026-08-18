// @ts-nocheck
import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { AssignDriverUseCase } from '../../application/use-cases/logistics.use-cases';

@Controller()
export class LogisticsKafkaController {
    constructor(private assignDriverUseCase: AssignDriverUseCase) {}

    @EventPattern('cropship.order.created')
    async handleOrderCreated(@Payload() message: any) {
        // stub: in reality you'd map order to delivery and schedule it
        console.log('Order created', message);
    }
}
