import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { IUserSecurityRepository } from '../../domain/contracts/user-security.repository.interface';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';

/**
 * ActivateUser Use Case
 * Handles activating a deactivated user and unlocking locked accounts
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class ActivateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly userSecurityRepository: IUserSecurityRepository,
  ) {}

  async execute(targetId: UserId): Promise<void> {
    const user = await this.userRepository.findById(targetId);

    if (!user) {
      throw new UserNotFoundException(targetId.value);
    }

    // 1. Re-activate user profile
    user.reactivate();

    // 2. Unlock security record (if exists)
    const security = await this.userSecurityRepository.findByUserId(targetId);
    if (security) {
      security.unlock();
      await this.userSecurityRepository.save(security);
    }

    // 3. Emit emits UserReactivated Event (routes to Audit and Auth)
    user.reactivate();

    // Save user aggregate which will publish events
    await this.userRepository.save(user);
  }
}

