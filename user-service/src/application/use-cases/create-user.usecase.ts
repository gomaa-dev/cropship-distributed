import { Injectable, Logger } from '@nestjs/common';
import { AdminRole, UserRole } from '@shared/domain/enums';
import { UnitOfWork } from '@shared/modules/database/unit-of-work';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UserAlreadyExistsException } from '../../domain/exceptions/user.exceptions';
import { User } from '../../domain/aggregates/user.aggregate';
import { CreateUserCommand } from '../commands/create-user.command';
import { IUserAdminGateway } from '../contracts/user-admin.gateway.interface';
import { IUserCustomerGateway } from '../contracts/user-customer.gateway.interface';
import { IUserLogisticsGateway } from '../contracts/user-logistics.gateway.interface';
import { IUserSupplierGateway } from '../contracts/user-supplier.gateway.interface';

/**
 * Register Use Case
 * Handles user registration business logic
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class CreateUserUseCase {
  private readonly logger = new Logger(CreateUserUseCase.name);

  constructor(
    private readonly userRepository: IUserRepository,
    private readonly customerGateway: IUserCustomerGateway,
    private readonly supplierGateway: IUserSupplierGateway,
    private readonly logisticsGateway: IUserLogisticsGateway,
    private readonly adminGateway: IUserAdminGateway,
    private readonly unitOfWork: UnitOfWork,
  ) {}

  async execute(command: CreateUserCommand): Promise<User> {
    if (command.email) {
      const exists = await this.userRepository.existsByEmail(command.email);
      if (exists) throw new UserAlreadyExistsException(command.email);
    }
    if (command.phoneNumber) {
      const existsPhone = await this.userRepository.findByPhoneNumber(command.phoneNumber);
      if (existsPhone) throw new UserAlreadyExistsException(command.phoneNumber);
    }

    return this.unitOfWork.run(async (context) => {
      const user = User.create({
        ...command,
        occuredAt: new Date(),
      });

      await this.userRepository.save(user, context);

      // Synchronous profile creation to prevent race conditions (e.g., mobile app /me call)
      try {
        await this.handleRoleCreation(user, command, context);
      } catch (error) {
        this.logger.error(
          {
            userId: user.id.value,
            role: user.role,
            err: error instanceof Error ? error : new Error(String(error)),
          },
          `Profile creation failed for ${user.role}`,
        );
        // Re-throw to ensure registration fails if profile cannot be created
        throw error;
      }

      return user;
    });
  }

  private async handleRoleCreation(
    user: User,
    command: CreateUserCommand,
    context?: TransactionContext,
  ): Promise<void> {
    const aggregateId = user.id.value;

    switch (user.role) {
      case UserRole.CUSTOMER:
        await this.customerGateway.createProfile(
          {
            userId: aggregateId,
            type: command.customerType!,
            email: user.email || '',
            name: user.name,
          },
          context,
        );
        break;

      case UserRole.SUPPLIER:
        await this.supplierGateway.createProfile(
          {
            userId: aggregateId,
            type: command.supplierType!,
            businessName: user.name ?? 'New Supplier',
          },
          context,
        );
        break;

      case UserRole.DRIVER:
        await this.logisticsGateway.createDriver(aggregateId, context);
        break;

      case UserRole.ADMIN:
        await this.adminGateway.createProfile(
          {
            userId: aggregateId,
            email: user.email || undefined,
            name: user.name ?? 'Admin',
            role: command.adminRole ?? AdminRole.VIEWER,
            actorId: 'system',
          },
          context,
        );
        break;

      default:
        this.logger.warn({ role: user.role }, `No specific profile creation defined for role: ${user.role}`);
    }
  }
}

