// @shared/auth/internal/application/use-cases/login.usecase.ts
import { Injectable } from '@nestjs/common';
// Ensure uuid is imported

import { v4 as uuidV4 } from 'uuid';

import { UserId } from '@shared/domain/value-object/user-id.vo';

import { IAuthRepository } from '../../domain/contracts/auth.repository.interface';
import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import { InvalidPhoneOrPasswordException, PasswordNotSetException } from '../../domain/exceptions/auth.exceptions';
import { UserToken } from '../../domain/aggregates/user-token.aggregate';
import { AuthResponse } from '../../domain/types/auth-tokens.type';
import { RefreshTokenPayload } from '../../domain/types/refresh-token-payload';
import { TokenFamily } from '../../domain/value-objects';
import { LoginCommand } from '../commands/login.command';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IJwtService } from '../contracts/jwt-token.service.interface';
import { IPasswordService } from '../contracts/password.service.interface';
import { AuthLoggerService } from '../services/auth-logger.service';

import { AccountLockedException } from '../../domain/exceptions/auth.exceptions';
import { ClientGrpc } from '@nestjs/microservices'; import { Inject } from '@nestjs/common';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly jwtService: IJwtService,
    private readonly passwordService: IPasswordService,
    private readonly authRepo: IAuthRepository,
    private readonly authLoggerService: AuthLoggerService,
    @Inject('USER_PACKAGE') private readonly userClient: ClientGrpc,
  ) {}

  async execute(command: LoginCommand): Promise<AuthResponse> {
    const { phoneNumber, password, tokenFamily, browserInfo, ipAddress } = command;

    // 1. Find user to check security state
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

    const user = await this.userGateway.findByPhoneNumber(formattedPhone);

    if (!user || !user.isActive || user.deletedAt) {
      throw new InvalidPhoneOrPasswordException();
    }

    // 2. Check for Account Lockout
    const userId = UserId.fromString(user.id);
    const security = await this.authRepo.findSecurityByUserId(userId);
    if (security && security.isLocked()) {
      throw new AccountLockedException({
        lockedUntil: security.lockedUntil!.toISOString(),
        remainingMs: security.getRemainingLockTime(),
      });
    }

    // 3. Verify credentials
    if (user.passwordHash === null) {
      throw new PasswordNotSetException();
    }

    const isPasswordValid = await this.passwordService.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      const lockoutState = await this.authRepo.recordFailedLogin(userId);
      
      if (lockoutState.wasLocked && lockoutState.lockedUntil) {
        // TODO: publish AccountLockedEvent via Outbox
      }

      await this.authLoggerService.logFailedLoginAttempt(formattedPhone, 'Invalid password', ipAddress);
      throw new InvalidPhoneOrPasswordException();
    }

    // 4. Update login metadata (resets failed attempts, 'Invalid credentials')
    await this.authRepo.updateLoginInfo(userId, ipAddress);

    // 5. Generate Access Token
    const jti = uuidV4();
    const accessToken = await this.jwtService.signAsyncAccessToken({
      userId: user.id,
      userRole: user.role,
      jti,
    });

    // 6. Generate & Persist Refresh Token
    const refreshTokenPayload: RefreshTokenPayload = {
      userId: user.id,
      tokenFamily: tokenFamily || uuidV4(),
    };
    const refreshToken = await this.createRefreshToken(
      refreshTokenPayload,
      browserInfo,
      ipAddress,
    );

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        phoneNumber: user.phoneNumber,
        name: user.name || '',
        role: user.role,
        preferredLanguage: user.preferredLanguage,
        hasCompletedOnboarding: user.hasCompletedOnboarding,
        phoneVerified: user.phoneVerified,
        customerId: user.customerId,
        supplierId: user.supplierId,
        type: user.type,
      },
    };
  }

  // ================== Helpers ==================

  private async createRefreshToken(
    payload: RefreshTokenPayload,
    browserInfo?: string,
    ipAddress?: string,
  ): Promise<string> {
    const refreshToken = await this.jwtService.signAsyncRefreshToken(payload);

    const userToken = UserToken.create({
      userId: UserId.fromString(payload.userId),
      refreshToken,
      tokenFamily: TokenFamily.fromString(payload.tokenFamily),
      expiresAt: this.jwtService.getRefreshTokenExpirationDate(),
      browserInfo: browserInfo || null,
      ipAddress: ipAddress || null,
    });

    await this.userTokenRepo.save(userToken);

    return refreshToken;
  }
}







