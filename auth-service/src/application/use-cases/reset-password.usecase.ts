import { Injectable, Logger } from '@nestjs/common';

import { RevocationReason, TokenInitiator, TokenType } from '@shared/domain/enums';
import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ITokenRepository } from '../../domain/contracts/token.repository.interface';
import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import {
  InvalidTokenException,
  InvalidCodeException,
  PasswordReuseException,
  UserNotFoundException,
  PhoneLockedOutException,
} from '../../domain/exceptions/auth.exceptions';
import { Token } from '../../domain/aggregates/token.aggregate';
import { ResetPasswordCommand } from '../commands/reset-password.command';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IPasswordService } from '../contracts/password.service.interface';
import { IAkedlyService } from '../contracts/akedly.service.interface';

@Injectable()
export class ResetPasswordUseCase {
  protected readonly logger = new Logger(ResetPasswordUseCase.name);

  constructor(
    private readonly tokenRepo: ITokenRepository,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly passwordService: IPasswordService,
    private readonly userGateway: IAuthUserGateway,
    private readonly cacheService: ICacheService,
    private readonly akedlyService: IAkedlyService,
  ) {}

  async execute(command: ResetPasswordCommand, ipAddress?: string) {
    const { token: tokenString, phoneNumber, code, newPassword } = command;

    let userIdVo: UserId;

    if (tokenString) {
      // Token-based reset (Admin/System initiated)
      const token = await this.tokenRepo.findByToken(tokenString);
      if (!token) {
        this.logger.warn('Password reset attempted with non-existent token');
        throw new InvalidTokenException();
      }
      this.validateToken(token);
      userIdVo = token.userId;

      // Old password reuse check is enforced for non-user-initiated resets
      // (e.g. suspicious activity, admin force) as a security requirement
      if (token.initiatedBy === TokenInitiator.SYSTEM || token.initiatedBy === TokenInitiator.ADMIN) {
        const user = await this.userGateway.findById(token.userId);
        if (!user) {
          this.logger.warn({ value: token.userId.value }, `User not found: ${token.userId.value}`);
          throw new UserNotFoundException({ userId: token.userId.value });
        }

        const isOldPassword = user.passwordHash
          ? await this.passwordService.compare(newPassword, user.passwordHash)
          : false;

        if (isOldPassword) {
          throw new PasswordReuseException();
        }
      }

      // Mark token as used (just lifecycle)
      token.markUsed();
      await this.tokenRepo.save(token);
    } else if (phoneNumber && code) {
      // OTP-based reset (User-initiated forgot password flow)
      let formattedPhone = phoneNumber.trim();
      const cleaned = formattedPhone.replace(/[^\d+]/g, '');
      if (cleaned.startsWith('+')) {
        formattedPhone = cleaned;
      } else {
        if (cleaned.startsWith('1555')) {
          formattedPhone = '+' + cleaned;
        } else if (cleaned.startsWith('0')) {
          formattedPhone = '+20' + cleaned.substring(1);
        } else if (cleaned.startsWith('20')) {
          formattedPhone = '+' + cleaned;
        } else if (cleaned.length === 10 && (cleaned.startsWith('10') || cleaned.startsWith('11') || cleaned.startsWith('12') || cleaned.startsWith('15'))) {
          formattedPhone = '+20' + cleaned;
        } else {
          formattedPhone = '+' + cleaned;
        }
      }

      // Enforce lockout check
      const failureKey = `forgot_password_failures:${formattedPhone}`;
      const failureCountStr = await this.cacheService.get(failureKey);
      const failureCount = failureCountStr ? parseInt(failureCountStr, 10) : 0;

      if (failureCount >= 5) {
        this.logger.warn({ phoneNumber: formattedPhone, failureCount }, `Verification locked out due to too many failures for phone ${formattedPhone}`);
        throw new PhoneLockedOutException({ phoneNumber: formattedPhone });
      }

      // Retrieve pending forgot password data from cache
      const dataKey = `forgot_password_data:${formattedPhone}`;
      const cachedData = await this.cacheService.get(dataKey);
      if (!cachedData) {
        await this.cacheService.set(failureKey, (failureCount + 1).toString(), 1800); // 30 mins TTL
        throw new InvalidCodeException(); // OTP session expired or missing
      }

      const { transactionReqID } = JSON.parse(cachedData);

      // Verify OTP via Akedly
      const isVerified = await this.akedlyService.verifyOtp(transactionReqID, code);
      if (!isVerified) {
        await this.cacheService.set(failureKey, (failureCount + 1).toString(), 1800); // 30 mins TTL
        throw new InvalidCodeException();
      }

      const user = await this.userGateway.findByPhoneNumber(formattedPhone);
      if (!user) {
        throw new UserNotFoundException({ phoneNumber: formattedPhone });
      }
      userIdVo = UserId.fromString(user.id);

      // Clean up cache and failure count upon successful reset
      await this.cacheService.delete(dataKey);
      await this.cacheService.delete(failureKey);
    } else {
      throw new InvalidTokenException();
    }

    // Update password
    const hashedPassword = await this.passwordService.hash(newPassword);

    // update user password
    await this.userGateway.updatePassword(
      userIdVo,
      hashedPassword,
      PasswordChangeReason.PASSWORD_RESET,
    );

    // Revoke all active refresh tokens for this user (Security requirement)
    const activeUserTokens = await this.userTokenRepo.findAllActiveByUser(userIdVo);
    if (activeUserTokens.length > 0) {
      activeUserTokens.forEach((ut) => ut.revoke(RevocationReason.PASSWORD_CHANGED));
      await this.userTokenRepo.saveMany(activeUserTokens);
    }

    this.logger.log({ value: userIdVo.value, ipAddress }, `Password reset completed for user ${userIdVo.value} from IP ${ipAddress}`);
  }

  private validateToken(token: Token) {
    if (token.type !== TokenType.PASSWORD_RESET) {
      this.logger.warn({ type: token.type }, `Wrong token type: ${token.type}`);
      throw new InvalidTokenException();
    }

    if (!token.isValid) {
      this.logger.warn(`Invalid token attempted: ${token.id.toString()}`);
      throw new InvalidTokenException();
    }

    if (token.isExpired()) {
      this.logger.warn(`Expired token attempted: ${token.id.toString()}`);
      throw new InvalidTokenException();
    }
  }
}

