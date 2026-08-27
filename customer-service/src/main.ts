import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';
import { CustomerServiceModule } from './customer-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('CustomerService');
  const app = await NestFactory.create(CustomerServiceModule);
  
  const microserviceApp = app as any;

  microserviceApp.connectMicroservice({
    transport: Transport.GRPC,
    options: {
      package: 'customer',
      protoPath: join(process.cwd(), 'shared/proto/generated/customer.proto'),
      url: '0.0.0.0:50056',
    },
  });

  microserviceApp.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'customer-service-group',
      },
    },
  });

  await microserviceApp.startAllMicroservices();
  await app.listen(3003);
  
  logger.log('Customer Microservice running gRPC server on 0.0.0.0:50056 and Kafka consumer');
}
bootstrap();
