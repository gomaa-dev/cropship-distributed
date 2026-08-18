import { Injectable } from '@nestjs/common';
import {
  CreateUserDto,
  IUserAPI,
  UserCompleteDto,
  UserIdentityDto,
  UserPublicDto,
  UserId as SharedUserId, NotificationSettingsDto
} from '@shared/contracts/user/api/user-api.interface';
import { UserRole } from '@shared/domain/enums';

import { UserId as LocalUserId } from '@user/domain/value-objects/user-id.vo';

import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UpdateUserCommand } from '../commands/update-user.command';
import { CreateUserCommand } from '../commands/create-user.command';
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

  async findIdentityById(userId: SharedUserId): Promise<UserIdentityDto | null> {
    return await this.userQueryService.findIdentityById(LocalUserId.fromString(userId));
  }

  async createUser(data: CreateUserDto): Promise<UserIdentityDto> {
    const command: CreateUserCommand = {
      email: data.email ?? null,
      passwordHash: data.passwordHash ?? null,
      role: data.role,
      name: data.name,
      address: data.address,
      phoneNumber: data.phoneNumber,
      customerType: data.customerType,
      supplierType: data.supplierType,
      adminRole: data.adminRole,
    };
    const user = await this.createUserUseCase.execute(command);
    const identity = await this.userQueryService.findIdentityById(LocalUserId.fromString(user.id.value));
    return identity || UserDtoMapper.toIdentityDto(user);
  }

  async findPublicProfileByEmail(email: string): Promise<UserPublicDto | null> {
    return await this.userQueryService.findPublicByEmail(email);
  }

  async getPublicProfileByEmail(email: string): Promise<UserPublicDto> {
    return this.userQueryService.getPublicByEmail(email);
  }

  async findIdentityByEmail(email: string): Promise<UserIdentityDto | null> {
    return await this.userQueryService.findIdentityByEmail(email);
  }

  async findCompleteProfileByPhone(phoneNumber: string): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteByPhone(phoneNumber);
  }

  async findIdentityByPhoneNumber(phoneNumber: string): Promise<UserIdentityDto | null> {
    return await this.userQueryService.findIdentityByPhoneNumber(phoneNumber);
  }

  async findCompleteById(userId: SharedUserId): Promise<UserCompleteDto | null> {
    return await this.userQueryService.findCompleteById(LocalUserId.fromString(userId));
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

  async updatePhoneNumber(userId: SharedUserId, phoneNumber: string): Promise<void> {
    const command: UpdateUserCommand = { phoneNumber, isSystemAction: true };
    await this.updateUserProfileUseCase.execute(LocalUserId.fromString(userId), command);
  }

  async getRole(userId: SharedUserId): Promise<UserRole> {
    return this.userQueryService.getRole(LocalUserId.fromString(userId));
  }

  async getNotificationPreferences(userId: SharedUserId): Promise<NotificationSettingsDto> {
    const settings = await this.userQueryService.getNotificationSettings(LocalUserId.fromString(userId));
    return {
      email: settings.preferences.some(p => p.channel === 'EMAIL' && p.enabled),
      sms: settings.preferences.some(p => p.channel === 'SMS' && p.enabled),
      push: settings.preferences.some(p => p.channel === 'PUSH' && p.enabled),
    };
  }

  async verifyEmail(userId: SharedUserId): Promise<void> {
    const user = await this.userRepo.findById(LocalUserId.fromString(userId));
    if (user) {
      user.verifyEmail();
      await this.userRepo.save(user);
    }
  }

  async verifyPhone(userId: SharedUserId): Promise<void> {
    const user = await this.userRepo.findById(LocalUserId.fromString(userId));
    if (user) {
      user.verifyPhone();
      await this.userRepo.save(user);
    }
  }

  async updatePassword(
    userId: SharedUserId,
    passwordHash: string,
    passwordChangeReason: PasswordChangeReason,
  ): Promise<void> {
    const user = await this.userRepo.findById(LocalUserId.fromString(userId));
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




