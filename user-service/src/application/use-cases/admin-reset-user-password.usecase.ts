import { Injectable, Logger } from '@nestjs/common';

import { UserId } from '@user/domain/value-objects/user-id.vo';

import { IUserRepository } from '../../domain/contracts/user.repository.interface';
import {
  AdminSelfActionProhibitedException,
  UserNotFoundException,
} from '../../domain/exceptions/user.exceptions';
import { IUserAuthGateway } from '../contracts/user-auth.gateway.interface';

@Injectable()
export class AdminResetUserPasswordUseCase {
  private readonly logger = new Logger(AdminResetUserPasswordUseCase.name);

  constructor(
    private readonly userRepository: IUserRepository,
    private readonly authGateway: IUserAuthGateway,
  ) {}

  async execute(adminId: string, targetId: string): Promise<void> {
    const adminUserId = UserId.fromString(adminId);
    const targetUserId = UserId.fromString(targetId);

    // 1. Guard: admin cannot reset their own password via admin action
    if (adminUserId.equals(targetUserId)) {
      throw new AdminSelfActionProhibitedException({ adminId });
    }

    // 2. Verify target user exists
    const user = await this.userRepository.findById(targetUserId);
    if (!user) {
      throw new UserNotFoundException(targetId);
    }

    // 3. Delegate password reset to auth module
    await this.authGateway.initiatePasswordReset(targetUserId);

    this.logger.log({ adminId, targetId }, `Password reset initiated by admin ${adminId} for user ${targetId}`);
  }
}

