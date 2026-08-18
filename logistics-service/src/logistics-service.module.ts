// @ts-nocheck
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { LogisticsGrpcController } from './api/controllers/logistics-grpc.controller';
import { LogisticsKafkaController } from './api/controllers/logistics-kafka.controller';
import { AssignDriverUseCase, StartDeliveryUseCase, FailDeliveryAttemptUseCase, CompleteDeliveryUseCase, GetActiveDeliveriesUseCase } from './application/use-cases/logistics.use-cases';
import { DeliveryQueryService } from './application/queries/delivery-query.service';
import { DriverRepository } from './infrastructure/persistence/repositories/driver.repository';
import { DeliveryRepository } from './infrastructure/persistence/repositories/delivery.repository';
import { LogisticsEventProducer } from './infrastructure/kafka/producers/logistics-event.producer';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'KAFKA_CLIENT',
                transport: Transport.KAFKA,
                options: {
                    client: {
                        clientId: 'logistics',
                        brokers: ['localhost:9092'],
                    },
                    consumer: {
                        groupId: 'logistics-consumer'
                    }
                }
            }
        ])
    ],
    controllers: [LogisticsGrpcController, LogisticsKafkaController],
    providers: [
        AssignDriverUseCase,
        StartDeliveryUseCase,
        FailDeliveryAttemptUseCase,
        CompleteDeliveryUseCase,
        GetActiveDeliveriesUseCase,
        DeliveryQueryService,
        { provide: 'IDriverRepository', useClass: DriverRepository },
        { provide: 'IDeliveryRepository', useClass: DeliveryRepository },
        LogisticsEventProducer,
    ],
})
export class LogisticsServiceModule {}
