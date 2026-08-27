import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { OTPRepository } from './infrastructure/persistence/repositories/otp.repository';
import { TokenRepository } from './infrastructure/persistence/repositories/token.repository';
import { SocialProviderLinkRepository } from './infrastructure/persistence/repositories/social-provider-link.repository';
import { AuthGrpcController } from './api/controllers/auth-grpc.controller';
import { AuthEventProducer } from './infrastructure/kafka/producers/auth-event.producer';
import { OutboxService } from '@shared/infra/outbox/outbox.service';
import { OutboxRelayService } from '@shared/infra/outbox/outbox-relay.service';
import { QueueIdempotencyGuard } from '@shared/infra/persistence/idempotency/idempotency.guard';

// Use Cases
import { LoginUseCase } from './application/use-cases/login.usecase';
import { AdminLoginUseCase } from './application/use-cases/admin-login.usecase';
import { LogoutUseCase } from './application/use-cases/logout.usecase';
import { LogoutAllSessionsUseCase } from './application/use-cases/logout-all-sessions.usecase';
import { RefreshTokenUseCase } from './application/use-cases/refresh-token.usecase';
import { ChangePasswordUseCase } from './application/use-cases/change-password.usecase';
import { ForgotPasswordUseCase } from './application/use-cases/forgot-password.usecase';
import { ResetPasswordUseCase } from './application/use-cases/reset-password.usecase';
import { SocialLoginUseCase } from './application/use-cases/social-login.usecase';
import { LinkSocialProviderUseCase } from './application/use-cases/link-social-provider.usecase';
import { UnlinkSocialProviderUseCase } from './application/use-cases/unlink-social-provider.usecase';
import { PhoneRegisterRequestUseCase, PhoneRegisterVerifyUseCase } from './application/use-cases/phone-register.usecase';
import { InitiatePhoneUpdateUseCase } from './application/use-cases/initiate-phone-update.usecase';
import { CompletePhoneUpdateUseCase } from './application/use-cases/complete-phone-update.usecase';
import { FirebaseVerifyTokenUseCase } from './application/use-cases/firebase-verify-token.usecase';
import { InitiateAdminPasswordResetUsecase } from './application/use-cases/initiate-admin-password-reset.usecase';
import { InitiateSystemPasswordResetUsecase } from './application/use-cases/initiate-system-password-reset.usecase';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(process.cwd(), 'shared/proto/generated/user.proto'),
          url: process.env.USER_SERVICE_URL || 'localhost:50051',
        },
      },
      {
        name: 'ADMIN_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'admin',
          protoPath: join(process.cwd(), 'shared/proto/generated/admin.proto'),
          url: process.env.ADMIN_SERVICE_URL || 'localhost:50061',
        },
      },
      {
        name: 'KAFKA_CLIENT',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'auth-service',
            brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
          },
          consumer: {
            groupId: 'auth-service-consumer',
          },
        },
      },
    ]),
  ],
  controllers: [AuthGrpcController],
  providers: [
    PrismaService,
    OutboxService,
    OutboxRelayService,
    QueueIdempotencyGuard,
    AuthEventProducer,
    {
      provide: 'OTP_REPOSITORY',
      useClass: OTPRepository,
    },
    {
      provide: 'TOKEN_REPOSITORY',
      useClass: TokenRepository,
    },
    {
      provide: 'SOCIAL_PROVIDER_LINK_REPOSITORY',
      useClass: SocialProviderLinkRepository,
    },
    LoginUseCase,
    AdminLoginUseCase,
    LogoutUseCase,
    LogoutAllSessionsUseCase,
    RefreshTokenUseCase,
    ChangePasswordUseCase,
    ForgotPasswordUseCase,
    ResetPasswordUseCase,
    SocialLoginUseCase,
    LinkSocialProviderUseCase,
    UnlinkSocialProviderUseCase,
    PhoneRegisterRequestUseCase, PhoneRegisterVerifyUseCase,
    InitiatePhoneUpdateUseCase,
    CompletePhoneUpdateUseCase,
    FirebaseVerifyTokenUseCase,
    InitiateAdminPasswordResetUsecase,
    InitiateSystemPasswordResetUsecase,
  ],
})
export class AuthServiceModule {}


