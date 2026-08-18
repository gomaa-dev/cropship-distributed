import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { IUserSecurityRepository } from '../../domain/contracts/user-security.repository.interface';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import {
  UserNotFoundException,
  UserNotLockedException,
} from '../../domain/exceptions/user.exceptions';
import { AdminUnlockUserCommand } from '../commands/admin-unlock-user.command';

/**
 * AdminUnlockUser Use Case
 * Allows administrators to manually unlock user accounts.
 */
@Injectable()
export class AdminUnlockUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly userSecurityRepository: IUserSecurityRepository,
  ) {}

  async execute(command: AdminUnlockUserCommand): Promise<void> {
    const targetUserId = UserId.fromString(command.targetUserId);

    const user = await this.userRepository.findById(targetUserId);
    if (!user) {
      throw new UserNotFoundException(targetUserId.value);
    }

    const security = await this.userSecurityRepository.findByUserId(targetUserId);

    if (security && security.isLocked()) {
      security.unlock();
      await this.userSecurityRepository.save(security);

      user.recordUnlockByAdmin();

      await this.userRepository.save(user);
    } else {
      throw new UserNotLockedException(targetUserId.value);
    }
  }
}

