// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { SearchServiceModule } from './search-service.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(SearchServiceModule);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'search',
      protoPath: join(process.cwd(), 'shared/proto/generated/search.proto'),
      url: '0.0.0.0:50058',
    },
  });

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId: 'search-service-consumer',
      },
    },
  });

  await app.startAllMicroservices();
  await app.listen(3000);
  console.log('Search Service is running on port 3000 and listening to gRPC on port 50058');
}
bootstrap();
