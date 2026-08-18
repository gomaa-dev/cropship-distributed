import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { RevocationReason } from '@shared/domain/enums';

import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import {
  AdminSelfActionProhibitedException,
  UserNotFoundException,
} from '../../domain/exceptions/user.exceptions';
import { ForceLogoutUserCommand } from '../commands/force-logout-user.command';
import { IUserAuthGateway } from '../contracts/user-auth.gateway.interface';

/**
 * ForceLogoutUser Use Case
 * Allows administrators to terminate all active sessions for a user.
 */
@Injectable()
export class ForceLogoutUserUseCase {
  constructor(
    private readonly authGateway: IUserAuthGateway,
    private readonly userRepo: IUserRepository,
  ) {}

  async execute(command: ForceLogoutUserCommand): Promise<void> {
    const adminId = UserId.fromString(command.adminId);
    const targetUserId = UserId.fromString(command.targetUserId);
    const reason = command.revocationReason as RevocationReason;

    // 2. guard: throw AdminSelfActionProhibitedException if admin === target
    if (adminId.equals(targetUserId)) {
      throw new AdminSelfActionProhibitedException({ adminId: adminId.value });
    }

    // 3. verify target user exists
    const user = await this.userRepo.findById(targetUserId);
    if (!user) {
      throw new UserNotFoundException(targetUserId.value);
    }

    // 4. delegate to IUserAuthGateway.forceLogoutUser()
    const sessionCount = await this.authGateway.forceLogoutUser(targetUserId, reason);

    // 5. emit UserForceLoggedOutByAdminEvent with session count
    user.recordForceLogout(reason, sessionCount);

    await this.userRepo.save(user);
  }
}

