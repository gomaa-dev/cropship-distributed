// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';
import { NotificationServiceModule } from './notification-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('NotificationService');
  const app = await NestFactory.create(NotificationServiceModule);
  
  const microserviceApp = app as any;

  microserviceApp.connectMicroservice({
    transport: Transport.GRPC,
    options: {
      package: 'notification',
      protoPath: join(process.cwd(), 'shared/proto/generated/notification.proto'),
      url: '0.0.0.0:50057',
    },
  });

  microserviceApp.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'notification-service-group',
      },
    },
  });

  await microserviceApp.startAllMicroservices();
  await app.listen(3007);
  
  logger.log('Notification Microservice running gRPC server on 0.0.0.0:50057 and Kafka consumer');
}
bootstrap();
