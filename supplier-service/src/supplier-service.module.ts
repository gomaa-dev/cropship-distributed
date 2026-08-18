import { Module } from '@nestjs/common';
import { PrismaService } from './shared/prisma/prisma.service';
import { SupplierGrpcController } from './api/controllers/supplier-grpc.controller';
import { SupplierRepository } from './infrastructure/persistence/repositories/supplier.repository';
import { SupplierReadRepository } from './infrastructure/persistence/repositories/supplier-read.repository';
import { CreateSupplierUseCase, UpdateSupplierUseCase, VerifySupplierUseCase, DeleteSupplierUseCase, CreateFarmerUseCase, CreateWholesalerUseCase } from './application/use-cases/supplier.use-cases';
import { SupplierQueryService } from './application/queries/supplier-query.service';
import { SupplierEventProducer } from './infrastructure/kafka/producers/supplier-event.producer';
import { SUPPLIER_READ_REPO_TOKEN, SUPPLIER_REPO_TOKEN } from './domain/contracts/repository-tokens';

@Module({
  controllers: [SupplierGrpcController],
  providers: [
    PrismaService,
    SupplierRepository,
    {
      provide: SUPPLIER_REPO_TOKEN,
      useClass: SupplierRepository
    },
    {
      provide: 'ISupplierRepository',
      useClass: SupplierRepository
    },
    SupplierReadRepository,
    {
      provide: SUPPLIER_READ_REPO_TOKEN,
      useClass: SupplierReadRepository
    },
    {
      provide: 'SUPPLIER_READ_REPOSITORY',
      useClass: SupplierReadRepository
    },
    CreateSupplierUseCase,
    CreateFarmerUseCase,
    CreateWholesalerUseCase,
    UpdateSupplierUseCase,
    DeleteSupplierUseCase,
    VerifySupplierUseCase,
    SupplierQueryService,
    SupplierEventProducer,
  ],
})
export class SupplierServiceModule {}
