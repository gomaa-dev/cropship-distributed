import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';
import { CatalogProductServiceModule } from './catalog-product-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('CatalogProductService');

  // gRPC service on port 50052
  const app = (await NestFactory.createMicroservice<MicroserviceOptions>(
    CatalogProductServiceModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'product',
        protoPath: join(process.cwd(), 'shared/proto/generated/product.proto'),
        url: '0.0.0.0:50052',
      },
    },
  )) as any;

  // Connect Kafka client to consume order/other events
  app.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
      },
      consumer: {
        groupId: 'catalog-product-service-consumer',
      },
    },
  });

  await app.startAllMicroservices();
  logger.log('Catalog/Product Microservice running hybrid servers: gRPC on 0.0.0.0:50052 & Kafka Consumer');
}
bootstrap();
