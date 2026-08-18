import { Injectable, Logger } from '@nestjs/common';

import { RevocationReason } from '@shared/domain/enums';
import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';

import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import {
  InvalidCurrentPasswordException,
  PasswordNotSetException,
  PasswordReuseException,
  UserNotFoundException,
} from '../../domain/exceptions/auth.exceptions';
import { ChangePasswordCommand } from '../commands/change-password.command';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IPasswordService } from '../contracts/password.service.interface';

@Injectable()
export class ChangePasswordUseCase {
  protected readonly logger = new Logger(ChangePasswordUseCase.name);

  constructor(
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly passwordService: IPasswordService,
    private readonly userGateway: IAuthUserGateway,
  ) {}

  async execute(command: ChangePasswordCommand): Promise<void> {
    const { userId, currentPassword, newPassword } = command;

    // 1. Fetch user identity
    const user = await this.userGateway.findById(userId);
    if (!user) {
      this.logger.warn({ value: userId.value }, `User not found for password change: ${userId.value}`);
      throw new UserNotFoundException({ userId: userId.value });
    }

    // 2. Verify user has a password set (social-only users might not have one)
    if (!user.passwordHash) {
      this.logger.warn({ value: userId.value }, `User ${userId.value} attempted password change but has no password set`);
      throw new PasswordNotSetException();
    }

    // 3. Verify current password
    const isCurrentPasswordValid = await this.passwordService.compare(
      currentPassword,
      user.passwordHash,
    );
    if (!isCurrentPasswordValid) {
      this.logger.warn({ value: userId.value }, `Invalid current password attempt for user ${userId.value}`);
      throw new InvalidCurrentPasswordException();
    }

    // 4. Verify new password is not same as old one
    const isSameAsOld = await this.passwordService.compare(newPassword, user.passwordHash);
    if (isSameAsOld) {
      throw new PasswordReuseException();
    }

    // 5. Update password
    const hashedPassword = await this.passwordService.hash(newPassword);

    await this.userGateway.updatePassword(
      userId,
      hashedPassword,
      PasswordChangeReason.USER_INITIATED,
    );

    // 6. Revoke all active refresh tokens (Security requirement)
    const activeUserTokens = await this.userTokenRepo.findAllActiveByUser(userId);
    if (activeUserTokens.length > 0) {
      activeUserTokens.forEach((ut) => ut.revoke(RevocationReason.PASSWORD_CHANGED));
      await this.userTokenRepo.saveMany(activeUserTokens);
    }

    this.logger.log({ value: userId.value }, `Password changed successfully for user ${userId.value}`);
  }
}
