import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';
import { AuthServiceModule } from './auth-service.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('AuthService');
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthServiceModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'auth',
        protoPath: join(process.cwd(), 'shared/proto/generated/auth.proto'),
        url: '0.0.0.0:50050',
      },
    },
  );

  await app.listen();
  logger.log('Auth Microservice running gRPC server on 0.0.0.0:50050');
}
bootstrap();
