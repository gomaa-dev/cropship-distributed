import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ProductRepository } from './infrastructure/persistence/repositories/product.repository';
import { CategoryRepository } from './infrastructure/persistence/repositories/category.repository';
import { ProductReadRepository } from './infrastructure/persistence/repositories/product-read.repository';
import { CategoryReadRepository } from './infrastructure/persistence/repositories/category-read.repository';
import { ProductQueryService } from './application/queries/product-query.service';
import { CategoryQueryService } from './application/queries/category-query.service';
import { ProductPersistenceStrategy } from './infrastructure/persistence/strategies/product-persistence.strategy';
import { CategoryPersistenceStrategy } from './infrastructure/persistence/strategies/category-persistence.strategy';
import { ProductGrpcController } from './api/controllers/product-grpc.controller';
import { ProductKafkaController } from './api/controllers/product-kafka.controller';
import { ProductEventProducer } from './infrastructure/kafka/producers/product-event.producer';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { OutboxRelayService } from '@shared/infra/outbox/outbox-relay.service';
import { QueueIdempotencyGuard } from '@shared/infra/persistence/idempotency/idempotency.guard';

import {
  PRODUCT_READ_REPO_TOKEN,
  CATEGORY_READ_REPO_TOKEN,
  PRODUCT_REPO_TOKEN,
  CATEGORY_REPO_TOKEN,
} from './domain/contracts/repository-tokens';

// Use Cases
import { CreateProductUseCase, UpdateProductUseCase, DeleteProductUseCase, FindProductByIdUseCase } from './application/use-cases/product.use-cases';
import { SetProductDiscountUseCase, RemoveProductDiscountUseCase } from './application/use-cases/discount.use-cases';
import { CreateCategoryUseCase, UpdateCategoryUseCase, DeleteCategoryUseCase } from './application/use-cases/category.use-cases';
import { ReserveStockUseCase, ReleaseStockUseCase, AdjustStockUseCase } from './application/use-cases/stock.use-cases';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'KAFKA_CLIENT',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'catalog-product-service',
            brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
          },
          consumer: {
            groupId: 'catalog-product-service-consumer',
          },
        },
      },
    ]),
  ],
  controllers: [ProductGrpcController, ProductKafkaController],
  providers: [
    PrismaService,
    OutboxService,
    OutboxRelayService,
    QueueIdempotencyGuard,
    ProductEventProducer,
    ProductPersistenceStrategy,
    CategoryPersistenceStrategy,
    ProductQueryService,
    CategoryQueryService,
    {
      provide: PRODUCT_REPO_TOKEN,
      useClass: ProductRepository,
    },
    {
      provide: 'PRODUCT_REPOSITORY',
      useClass: ProductRepository,
    },
    {
      provide: CATEGORY_REPO_TOKEN,
      useClass: CategoryRepository,
    },
    {
      provide: 'CATEGORY_REPOSITORY',
      useClass: CategoryRepository,
    },
    {
      provide: PRODUCT_READ_REPO_TOKEN,
      useClass: ProductReadRepository,
    },
    {
      provide: CATEGORY_READ_REPO_TOKEN,
      useClass: CategoryReadRepository,
    },
    CreateProductUseCase,
    UpdateProductUseCase,
    DeleteProductUseCase,
    FindProductByIdUseCase,
    SetProductDiscountUseCase,
    RemoveProductDiscountUseCase,
    CreateCategoryUseCase,
    UpdateCategoryUseCase,
    DeleteCategoryUseCase,
    ReserveStockUseCase,
    ReleaseStockUseCase,
    AdjustStockUseCase,
  ],
})
export class CatalogProductServiceModule {}
