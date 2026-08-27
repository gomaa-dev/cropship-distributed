import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { OrderGrpcController } from './api/controllers/order-grpc.controller';
import { OrderKafkaController } from './api/controllers/order-kafka.controller';
import { CreateOrderUseCase } from './application/use-cases/create-order.use-case';
import { CancelOrderUseCase } from './application/use-cases/cancel-order.use-case';
import { OrderLifecycleUseCases } from './application/use-cases/order-lifecycle.use-cases';
import { CartUseCases } from './application/use-cases/cart.use-cases';
import {
  AddOrderNoteUseCase,
  MarkPaymentReceivedUseCase,
  SubmitRefundRequestUseCase,
  ApproveRefundRequestUseCase,
  RejectRefundRequestUseCase
} from './application/use-cases/order-misc.use-cases';
import { OrderQueryService } from './application/queries/order-query.service';
import { CartQueryService } from './application/queries/cart-query.service';
import { CreateOrderSaga } from './application/sagas/create-order.saga';
import { CancelOrderSaga } from './application/sagas/cancel-order.saga';
import { OrderRepository } from './infrastructure/persistence/repositories/order.repository';
import { CartRepository } from './infrastructure/persistence/repositories/cart.repository';
import { OrderQueryRepository } from './infrastructure/persistence/repositories/order-read.repository';
import { CartReadRepository } from './infrastructure/persistence/repositories/cart-read.repository';
import { OrderPersistenceStrategy } from './infrastructure/persistence/strategies/order-persistence.strategy';
import { CartPersistenceStrategy } from './infrastructure/persistence/strategies/cart-persistence.strategy';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { OutboxRelayService } from '@shared/infra/outbox/outbox-relay.service';
import {
  ORDER_READ_REPO_TOKEN,
  CART_READ_REPO_TOKEN,
  ORDER_REPO_TOKEN,
  CART_REPO_TOKEN,
} from './domain/contracts/repository-tokens';

import { OrderKafkaConsumer } from './infrastructure/kafka/consumers/order-kafka.consumer';
import { OrderSagaKafkaController } from './infrastructure/kafka/consumers/order-saga-kafka.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'PRODUCT_GRPC_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'product',
          protoPath: join(process.cwd(), 'shared/proto/generated/product.proto'),
          url: process.env.CATALOG_PRODUCT_SERVICE_URL || '0.0.0.0:50052',
        },
      },
      {
        name: 'PAYMENT_GRPC_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'payment',
          protoPath: join(process.cwd(), 'shared/proto/generated/payment.proto'),
          url: process.env.PAYMENT_SERVICE_URL || '0.0.0.0:50053',
        },
      },
      {
        name: 'KAFKA_CLIENT',
        transport: Transport.KAFKA,
        options: {
          client: {
            brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
          },
          consumer: {
            groupId: 'order-service-outbox-consumer',
          },
        },
      },
    ]),
  ],
  controllers: [OrderGrpcController, OrderKafkaController, OrderKafkaConsumer, OrderSagaKafkaController],
  providers: [
    PrismaService,
    OutboxService,
    OutboxRelayService,
    OrderPersistenceStrategy,
    CartPersistenceStrategy,
    OrderQueryService,
    CartQueryService,
    CreateOrderUseCase,
    CancelOrderUseCase,
    OrderLifecycleUseCases,
    CartUseCases,
    AddOrderNoteUseCase,
    MarkPaymentReceivedUseCase,
    SubmitRefundRequestUseCase,
    ApproveRefundRequestUseCase,
    RejectRefundRequestUseCase,
    CreateOrderSaga,
    CancelOrderSaga,
    {
      provide: ORDER_REPO_TOKEN,
      useClass: OrderRepository,
    },
    {
      provide: 'ORDER_REPOSITORY',
      useClass: OrderRepository,
    },
    {
      provide: CART_REPO_TOKEN,
      useClass: CartRepository,
    },
    {
      provide: 'CART_REPOSITORY',
      useClass: CartRepository,
    },
    {
      provide: ORDER_READ_REPO_TOKEN,
      useClass: OrderQueryRepository,
    },
    {
      provide: CART_READ_REPO_TOKEN,
      useClass: CartReadRepository,
    },
  ],
})
export class OrderServiceModule {}
