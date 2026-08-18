import { Injectable } from '@nestjs/common';
import {
  CreateUserDto,
  IUserAPI,
  UserCompleteDto,
  UserIdentityDto,
  UserPublicDto,
} from '@shared/api/user/user-api.interface';
import { UserRole } from '@shared/domain/enums';

import { UserId } from '@user/domain/value-objects/user-id.vo';

import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { NotificationSettingsDto } from '@shared/contracts/notification/notification-settings.read-repository.interface';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UpdateUserCommand } from '../commands/update-user.command';
import { IUserQueryService } from '../contracts/user-query.service.interface';
import { UserDtoMapper } from '../mappers/user-dto.mapper';
import { ActivateUserUseCase } from '../use-cases/activate-user.usecase';
import { CreateUserUseCase } from '../use-cases/create-user.usecase';
import { DeactivateUserUseCase } from '../use-cases/deactivate-user.usecase';
import { UpdateUserProfileUseCase } from '../use-cases/update-user-profile.usecase';

@Injectable()
export class UserAPI implements IUserAPI {
  constructor(
    private readonly userQueryService: IUserQueryService,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly updateUserProfileUseCase: UpdateUserProfileUseCase,
    private readonly activateUserUseCase: ActivateUserUseCase,
    private readonly deactivateUserUseCase: DeactivateUserUseCase,
    private readonly userRepo: IUserRepository,
  ) {}
  async findIdentityById(userId: UserId): Promise<UserIdentityDto | null> {
    return await this.userQueryService.findIdentityById(userId);
  }

  async createUser(data: CreateUserDto): Promise<UserIdentityDto> {
    const user = await this.createUserUseCase.execute(data.toCommand());
    const identity = await this.userQueryService.findIdentityById(UserId.fromString(user.id.value));
    return identity || UserDtoMapper.toIdentityDto(user);
  }

  async findPublicProfileByEmail(email: string): Promise<UserPublicDto | null> {
    return await this.userQueryService.findPublicByEmail(email);
  }

  async getPublicProfileByEmail(email: string): Promise<UserPublicDto> {
    return this.userQueryService.getPublicByEmail(email);
  }

  /**
   * For Auth Module specifically.
   * Uses Identity DTO to securely pass the password hash internally.
   */
  async findIdentityByEmail(email: string): Promise<UserIdentityDto | null> {
    return await this.userQueryService.findIdentityByEmail(email);
  }

  async findCompleteProfileByPhone(phoneNumber: string): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteByPhone(phoneNumber);
  }

  async findIdentityByPhoneNumber(phoneNumber: string): Promise<UserIdentityDto | null> {
    return await this.userQueryService.findIdentityByPhoneNumber(phoneNumber);
  }

  async findCompleteById(userId: UserId): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteById(userId);
  }

  async findCompleteByCustomerId(customerId: string): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteByCustomerId(customerId);
  }

  async findCompleteBySupplierId(supplierId: string): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteBySupplierId(supplierId);
  }

  async findCompleteByDriverId(driverId: string): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteByDriverId(driverId);
  }

  async findCompleteByEmail(email: string): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteByEmail(email);
  }

  async updatePhoneNumber(userId: UserId, phoneNumber: string): Promise<void> {
    const command: UpdateUserCommand = { phoneNumber, isSystemAction: true };
    await this.updateUserProfileUseCase.execute(userId, command);
  }

  async getRole(userId: UserId): Promise<UserRole> {
    return this.userQueryService.getRole(userId);
  }

  async getNotificationPreferences(userId: UserId): Promise<NotificationSettingsDto> {
    return this.userQueryService.getNotificationSettings(userId);
  }

  async verifyEmail(userId: UserId): Promise<void> {
    const user = await this.userRepo.findById(userId);
    if (user) {
      user.verifyEmail();
      await this.userRepo.save(user);
    }
  }

  async verifyPhone(userId: UserId): Promise<void> {
    const user = await this.userRepo.findById(userId);
    if (user) {
      user.verifyPhone();
      await this.userRepo.save(user);
    }
  }

  async updatePassword(
    userId: UserId,
    passwordHash: string,
    passwordChangeReason: PasswordChangeReason,
  ): Promise<void> {
    const user = await this.userRepo.findById(userId);
    if (user) {
      user.changePassword(passwordHash, passwordChangeReason);
      await this.userRepo.save(user);
    }
  }

  async getOrCreateUserByEmail(data: {
    email: string;
    name: string;
    role: UserRole;
  }): Promise<UserIdentityDto> {
    const existing = await this.findIdentityByEmail(data.email);
    if (existing) return existing;

    return this.createUser(
      new CreateUserDto({
        email: data.email,
        name: data.name,
        role: data.role,
        passwordHash: null,
      }),
    );
  }
}




