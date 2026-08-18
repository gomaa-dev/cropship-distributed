import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PrismaService } from './shared/prisma/prisma.service';
import { UserRepository } from './infrastructure/persistence/repositories/user.repository';
import { UserReadRepository } from './infrastructure/persistence/repositories/user-read.repository';
import { UserQueryService } from './application/queries/user-query.service';
import { UserPersistenceStrategy } from './infrastructure/persistence/strategies/user-persistence.strategy';
import { UserGrpcController } from './api/controllers/user-grpc.controller';
import { UserKafkaController } from './api/controllers/user-kafka.controller';
import { UserEventProducer } from './infrastructure/kafka/producers/user-event.producer';
import { OutboxService } from './shared/outbox/outbox.service';
import { OutboxRelayService } from './shared/outbox/outbox-relay.service';
import { QueueIdempotencyGuard } from './shared/idempotency/idempotency.guard';

import { USER_READ_REPO_TOKEN, USER_REPO_TOKEN } from './domain/contracts/repository-tokens';

// Use Cases
import { CreateUserUseCase } from './application/use-cases/create-user.usecase';
import { UpdateUserProfileUseCase } from './application/use-cases/update-user-profile.usecase';
import { ActivateUserUseCase } from './application/use-cases/activate-user.usecase';
import { DeactivateUserUseCase } from './application/use-cases/deactivate-user.usecase';
import { DeleteUserUseCase } from './application/use-cases/delete-user.usecase';
import { RestoreDeletedUserUseCase } from './application/use-cases/restore-deleted-user.usecase';
import { ForceLogoutUserUseCase } from './application/use-cases/force-logout-user.usecase';
import { AdminUpdateUserUseCase } from './application/use-cases/admin-update-user.usecase';
import { AdminResetUserPasswordUseCase } from './application/use-cases/admin-reset-user-password.usecase';
import { AdminUnlockUserUseCase } from './application/use-cases/admin-unlock-user.usecase';
import { AdminVerifyEmailUseCase } from './application/use-cases/admin-verify-email.usecase';
import { AdminVerifyPhoneUseCase } from './application/use-cases/admin-verify-phone.usecase';
import { AdminDeleteUserUseCase } from './application/use-cases/admin-delete-user.usecase';


@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'KAFKA_CLIENT',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'user-service',
            brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
          },
          consumer: {
            groupId: 'user-service-consumer',
          },
        },
      },
    ]),
  ],
  controllers: [UserGrpcController, UserKafkaController],
  providers: [
    PrismaService,
    OutboxService,
    OutboxRelayService,
    QueueIdempotencyGuard,
    UserEventProducer,
    UserPersistenceStrategy,
    UserQueryService,
    {
      provide: USER_REPO_TOKEN,
      useClass: UserRepository,
    },
    {
      provide: 'USER_REPOSITORY',
      useClass: UserRepository,
    },
    {
      provide: USER_READ_REPO_TOKEN,
      useClass: UserReadRepository,
    },
    {
      provide: 'USER_READ_REPOSITORY',
      useClass: UserReadRepository,
    },
    CreateUserUseCase,
    UpdateUserProfileUseCase,
    ActivateUserUseCase,
    DeactivateUserUseCase,
    DeleteUserUseCase,
    RestoreDeletedUserUseCase,
    ForceLogoutUserUseCase,
    AdminUpdateUserUseCase,
    AdminResetUserPasswordUseCase,
    AdminUnlockUserUseCase,
    AdminVerifyEmailUseCase,
    AdminVerifyPhoneUseCase,
    AdminDeleteUserUseCase,
    
  ],
})
export class UserServiceModule {}



