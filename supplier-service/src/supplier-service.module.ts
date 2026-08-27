import { Module } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { SupplierGrpcController } from './api/controllers/supplier-grpc.controller';
import { SupplierRepository } from './infrastructure/persistence/repositories/supplier.repository';
import { SupplierReadRepository } from './infrastructure/persistence/repositories/supplier-read.repository';
import { CreateSupplierUseCase } from './application/use-cases/create-supplier.usecase';
import { UpdateSupplierUseCase } from './application/use-cases/update-supplier.usecase';
import { VerifySupplierUseCase } from './application/use-cases/verify-supplier.usecase';
import { DeleteSupplierUseCase } from './application/use-cases/delete-supplier.usecase';
import { CreateFarmerUseCase } from './application/use-cases/create-farmer.usecase';
import { CreateWholesalerUseCase } from './application/use-cases/create-wholesaler.usecase';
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
