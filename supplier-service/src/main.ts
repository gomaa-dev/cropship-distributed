// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { SupplierServiceModule } from './supplier-service.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(SupplierServiceModule, {
    transport: Transport.GRPC,
    options: {
      package: 'supplier',
      protoPath: join(process.cwd(), 'shared/proto/generated/supplier.proto'),
      url: '0.0.0.0:50059',
    },
  });
  await app.listen();
}
bootstrap();
