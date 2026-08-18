import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { AdminSelfActionProhibitedException } from '../../domain/exceptions/user.exceptions';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';

/**
 * DeactivateUser Use Case
 * Handles deactivating a user
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class DeactivateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}
  async execute(adminId: UserId, targetId: UserId) {
    if (adminId.equals(targetId)) {
      throw new AdminSelfActionProhibitedException({ adminId: adminId.value });
    }

    const user = await this.userRepository.findById(targetId);
    
    if (!user) {
      throw new UserNotFoundException(targetId.value);
    }

    user.deactivate();
    await this.userRepository.save(user);
  }
}

