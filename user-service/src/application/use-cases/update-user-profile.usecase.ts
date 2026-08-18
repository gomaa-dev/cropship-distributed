import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { EmailAlreadyExistsException, PhoneUpdateRestrictedException } from '../../domain/exceptions/user.exceptions';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';
import { User } from '../../domain/aggregates/user.aggregate';
import { UpdateUserCommand } from '../commands/update-user.command';

@Injectable()
export class UpdateUserProfileUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(userId: UserId, command: UpdateUserCommand): Promise<User> {
    // 1. Fetch current state (Atomic read)
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new UserNotFoundException(userId.value);
    }

    // 2. Block direct phone updates
    if (command.phoneNumber && command.phoneNumber !== user.phoneNumber && !command.isSystemAction) {
      throw new PhoneUpdateRestrictedException();
    }

    // 3. Safely handle email change
    if (command.email) {
      const normalizedEmail = command.email.toLowerCase().trim();
      if (user.email !== normalizedEmail) {
        const exists = await this.userRepo.existsByEmail(normalizedEmail);
        if (exists) {
          throw new EmailAlreadyExistsException();
        }
        user.changeEmail(normalizedEmail);
      }
    }

    // 3. Delegate other logic to domain
    user.updateProfile({
      name: command.name,
      phoneNumber: command.phoneNumber,
      preferredLanguage: command.preferredLanguage,
    });

    if (command.hasCompletedOnboarding) {
      user.completeOnboarding();
    }

    // 4. Persist (Optimistic locking check happens here)
    await this.userRepo.save(user);

    return user;
  }
}

