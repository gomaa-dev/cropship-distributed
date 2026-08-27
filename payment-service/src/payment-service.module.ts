import { Module } from '@nestjs/common';
import { PaymentGrpcController } from './api/controllers/payment-grpc.controller';
import { PaymentKafkaController } from './api/controllers/payment-kafka.controller';
import { PaymentQueryService } from './application/queries/payment-query.service';
import { ProcessPaymentSaga } from './application/sagas/process-payment.saga';
import { PaymentEventProducer } from './infrastructure/kafka/producers/payment-event.producer';
import { PaymentRepository } from './infrastructure/persistence/repositories/payment.repository';
import { PaymentReadStrategy } from './infrastructure/persistence/payment.read-strategy';
import { PrismaClient } from '../prisma/generated-client';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { PAYMENT_READ_REPO_TOKEN, PAYMENT_REPO_TOKEN } from './domain/contracts/repository-tokens';
import { FraudDetectionService, CustomerSpendingPatternService } from './application/use-cases/fraud.use-cases';
import {
  RequestManualPaymentUseCase,
  SubmitManualPaymentUseCase,
  ConfirmManualPaymentUseCase,
  RejectManualPaymentUseCase,
  SubmitRemainingPaymentUseCase,
  ConfirmRemainingPaymentUseCase,
  RejectRemainingPaymentUseCase,
  UploadPaymentScreenshotUseCase
} from './application/use-cases/manual-payment.use-cases';
import {
  InitiateRefundUseCase,
  CompleteRefundUseCase,
  RejectRefundUseCase
} from './application/use-cases/refund.use-cases';

@Module({
  controllers: [PaymentGrpcController, PaymentKafkaController],
  providers: [
    PrismaService,
    {
      provide: PrismaClient,
      useExisting: PrismaService,
    },
    {
      provide: PAYMENT_REPO_TOKEN,
      useClass: PaymentRepository,
    },
    {
      provide: 'IPaymentRepository',
      useClass: PaymentRepository,
    },
    {
      provide: PAYMENT_READ_REPO_TOKEN,
      useClass: PaymentReadStrategy,
    },
    {
      provide: 'PAYMENT_READ_REPOSITORY',
      useClass: PaymentReadStrategy,
    },
    PaymentQueryService,
    ProcessPaymentSaga,
    PaymentEventProducer,
    FraudDetectionService,
    CustomerSpendingPatternService,
    RequestManualPaymentUseCase,
    SubmitManualPaymentUseCase,
    ConfirmManualPaymentUseCase,
    RejectManualPaymentUseCase,
    SubmitRemainingPaymentUseCase,
    ConfirmRemainingPaymentUseCase,
    RejectRemainingPaymentUseCase,
    UploadPaymentScreenshotUseCase,
    InitiateRefundUseCase,
    CompleteRefundUseCase,
    RejectRefundUseCase,
  ],
})
export class PaymentServiceModule {}


