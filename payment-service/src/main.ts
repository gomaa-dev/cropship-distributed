import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';
import { PaymentServiceModule } from './payment-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('PaymentService');
  const app = await NestFactory.create(PaymentServiceModule);
  
  const microserviceApp = app as any;

  microserviceApp.connectMicroservice({
    transport: Transport.GRPC,
    options: {
      package: 'payment',
      protoPath: join(process.cwd(), 'shared/proto/generated/payment.proto'),
      url: '0.0.0.0:50054',
    },
  });

  microserviceApp.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'payment-service-group',
      },
    },
  });

  await microserviceApp.startAllMicroservices();
  await app.listen(3004);
  
  logger.log('Payment Microservice running gRPC server on 0.0.0.0:50054 and Kafka consumer');
}
bootstrap();
