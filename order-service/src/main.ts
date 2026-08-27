import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';
import { OrderServiceModule } from './order-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('OrderService');

  // gRPC service on port 50053
  const app = (await NestFactory.createMicroservice<MicroserviceOptions>(
    OrderServiceModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'order',
        protoPath: join(process.cwd(), 'shared/proto/generated/order.proto'),
        url: '0.0.0.0:50053',
      },
    },
  )) as any;

  // Connect Kafka client to consume events
  app.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
      },
      consumer: {
        groupId: 'order-service-consumer',
      },
    },
  });

  await app.startAllMicroservices();
  logger.log('Order Microservice running hybrid servers: gRPC on 0.0.0.0:50053 & Kafka Consumer');
}
bootstrap();
