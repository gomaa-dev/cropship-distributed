import { Module } from '@nestjs/common';
import { CustomerGrpcController } from './api/controllers/customer-grpc.controller';
import { CustomerKafkaController } from './api/controllers/customer-kafka.controller';
import { 
  CreateCustomerUseCase, 
  FindCustomerByIdUseCase, 
  UpdateGatewayCustomerIdUseCase 
} from './application/use-cases/customer.use-cases';
import { 
  AddAddressUseCase, 
  UpdateAddressUseCase, 
  RemoveAddressUseCase, 
  SetDefaultAddressUseCase, 
  GetCustomerAddressUseCase, 
  GetCustomerAddressesUseCase 
} from './application/use-cases/address.use-cases';
import { SubscriptionOrchestrationService } from './application/use-cases/subscription.use-cases';
import { 
  AddToWishlistUseCase, 
  RemoveFromWishlistUseCase, 
  WishlistQueryService 
} from './application/use-cases/wishlist.use-cases';
import { CustomerEventProducer } from './infrastructure/kafka/producers/customer-event.producer';
import { CustomerRepository } from './infrastructure/persistence/repositories/customer.repository';
import { SubscriptionPlanRepository } from './infrastructure/persistence/repositories/subscription-plan.repository';
import { PrismaClient } from '../prisma/generated-client';
import { PrismaService } from '@shared/modules/database/prisma.service';

@Module({
  controllers: [CustomerGrpcController, CustomerKafkaController],
  providers: [
    PrismaService,
    {
      provide: PrismaClient,
      useExisting: PrismaService,
    },
    {
      provide: 'ICustomerRepository',
      useClass: CustomerRepository,
    },
    {
      provide: 'ISubscriptionPlanRepository',
      useClass: SubscriptionPlanRepository,
    },
    CreateCustomerUseCase,
    FindCustomerByIdUseCase,
    UpdateGatewayCustomerIdUseCase,
    AddAddressUseCase,
    UpdateAddressUseCase,
    RemoveAddressUseCase,
    SetDefaultAddressUseCase,
    GetCustomerAddressUseCase,
    GetCustomerAddressesUseCase,
    SubscriptionOrchestrationService,
    AddToWishlistUseCase,
    RemoveFromWishlistUseCase,
    WishlistQueryService,
    CustomerEventProducer,
  ],
})
export class CustomerServiceModule {}
