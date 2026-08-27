// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { PromotionServiceModule } from './promotion-service.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    PromotionServiceModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'promotion',
        protoPath: join(process.cwd(), 'shared/proto/generated/promotion.proto'),
        url: '0.0.0.0:50060',
      },
    },
  );
  await app.listen();
}
bootstrap();
