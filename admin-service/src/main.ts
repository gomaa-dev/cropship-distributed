// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { AdminServiceModule } from './admin-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AdminServiceModule, {
    transport: Transport.GRPC,
    options: {
      url: '0.0.0.0:50061',
      package: 'admin',
      protoPath: join(process.cwd(), 'shared/proto/generated/admin.proto'),
    },
  });
  await app.listen();
}
bootstrap();
