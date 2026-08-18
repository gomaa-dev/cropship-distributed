import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';

/**
 * AdminVerifyPhone Use Case
 * Allows administrators to manually verify a user's phone number.
 */
@Injectable()
export class AdminVerifyPhoneUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(adminId: UserId, targetUserId: UserId): Promise<void> {
    const user = await this.userRepository.findById(targetUserId);
    if (!user) {
      throw new UserNotFoundException(targetUserId.value);
    }

    user.verifyPhone();
    await this.userRepository.save(user);
  }
}

