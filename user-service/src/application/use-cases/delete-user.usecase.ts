import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/user.exceptions';

/**
 * DeleteUser Use Case
 * Handles deleting a user
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class DeleteUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}
  async execute(userId: UserId) {
    const user = await this.userRepository.findById(userId);
    
    if (!user) {
      throw new UserNotFoundException(userId.value);
    }

    user.delete();
    await this.userRepository.save(user);
  }
}

