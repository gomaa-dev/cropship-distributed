import { Injectable } from '@nestjs/common';
import { UserPublicDto } from '@shared/contracts/user/api/user-api.interface';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import {
  CannotModifyOwnRoleException,
  EmailAlreadyExistsException,
  UserNotFoundException,
} from '../../domain/exceptions/user.exceptions';
import { AdminUpdateUserCommand } from '../commands/admin-update-user.command';
import { UserDtoMapper } from '../mappers/user-dto.mapper';

/**
 * Update User Use Case
 */
@Injectable()
export class AdminUpdateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(
    adminId: UserId,
    targetId: UserId,
    command: AdminUpdateUserCommand,
  ): Promise<UserPublicDto> {
    if (command.role && adminId.equals(targetId)) {
      throw new CannotModifyOwnRoleException();
    }

    const user = await this.userRepository.findById(targetId);

    if (!user) {
      throw new UserNotFoundException(targetId.value);
    }

    if (command.email) {
      const normalizedEmail = command.email.toLowerCase().trim();
      if (user.email !== normalizedEmail) {
        const exists = await this.userRepository.existsByEmail(normalizedEmail);
        if (exists) {
          throw new EmailAlreadyExistsException();
        }
        user.changeEmail(normalizedEmail);
      }
    }

    if (
      command.name !== undefined ||
      command.phoneNumber !== undefined ||
      command.country !== undefined ||
      command.preferredLanguage !== undefined ||
      command.timezone !== undefined
    ) {
      user.updateProfile({
        name: command.name,
        phoneNumber: command.phoneNumber,
        country: command.country,
        preferredLanguage: command.preferredLanguage,
        timezone: command.timezone,
      });
    }

    if (command.role) {
      user.changeRole(command.role);
    }

    if (command.isActive !== undefined) {
      if (command.isActive) {
        user.reactivate();
      } else {
        if (adminId.equals(targetId)) {
          // Additional safety check for isActive=false on self
          // Though typically covered by 'deactivate' specific use case
        }
        user.deactivate();
      }
    }

    if (command.hasCompletedOnboarding) {
      user.completeOnboarding();
    }

    await this.userRepository.save(user);

    return UserDtoMapper.toPublicDto(user);
  }
}



