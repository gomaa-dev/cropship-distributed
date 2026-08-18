import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';

/**
 * AdminVerifyEmail Use Case
 * Allows administrators to manually verify a user's email address.
 */
@Injectable()
export class AdminVerifyEmailUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(adminId: UserId, targetUserId: UserId): Promise<void> {
    const user = await this.userRepository.findById(targetUserId);
    if (!user) {
      throw new UserNotFoundException(targetUserId.value);
    }

    user.verifyEmail();
    await this.userRepository.save(user);
  }
}

