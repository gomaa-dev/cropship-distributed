import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';

/**
 * RestoreDeletedUser Use Case
 * Handles restoreDeletedUser business logic
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class RestoreDeletedUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}
  async execute(adminId: UserId, targetId: UserId): Promise<void> {
    const user = await this.userRepository.findById(targetId, true);
    
    if (!user) {
      throw new UserNotFoundException(targetId.value);
    }

    user.restore();
    await this.userRepository.save(user);
  }
}

