import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';
import { UserServiceModule } from './user-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('UserService');

  // gRPC service on port 50051
  const app = (await NestFactory.createMicroservice<MicroserviceOptions>(
    UserServiceModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'user',
        protoPath: join(process.cwd(), 'shared/proto/generated/user.proto'),
        url: '0.0.0.0:50051',
      },
    },
  )) as any;

  // Connect Kafka client to consume auth/security/other topics
  app.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
      },
      consumer: {
        groupId: 'user-service-consumer',
      },
    },
  });

  await app.startAllMicroservices();
  logger.log('User Microservice running hybrid servers: gRPC on 0.0.0.0:50051 & Kafka Consumer');
}
bootstrap();
