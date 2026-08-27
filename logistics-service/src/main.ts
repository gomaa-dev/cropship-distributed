// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { LogisticsServiceModule } from './logistics-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
    const app = await NestFactory.create(LogisticsServiceModule);

    // gRPC setup
    (app as any).connectMicroservice({
        transport: Transport.GRPC,
        options: {
            package: 'logistics',
            protoPath: join(process.cwd(), 'shared/proto/generated/logistics.proto'),
            url: 'localhost:50055'
        }
    });

    // Kafka setup
    (app as any).connectMicroservice({
        transport: Transport.KAFKA,
        options: {
            client: {
                brokers: ['localhost:9092'],
            },
            consumer: {
                groupId: 'logistics-consumer',
            },
        },
    });

    await app.startAllMicroservices();
    await app.listen(3003);
    console.log('Logistics Service running (Hybrid: HTTP/gRPC/Kafka)');
}
bootstrap();
