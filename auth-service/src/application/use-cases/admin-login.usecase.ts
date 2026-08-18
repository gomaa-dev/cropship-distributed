import { Injectable } from '@nestjs/common';
import { v4 as uuidV4 } from 'uuid';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { IAdminApi } from '@shared/contracts/admin/api/admin-api.interface';

import { IAuthRepository } from '../../domain/contracts/auth.repository.interface';
import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import { InvalidPhoneOrPasswordException, PasswordNotSetException, AdminInactiveException } from '../../domain/exceptions/auth.exceptions';
import { UserToken } from '../../domain/aggregates/user-token.aggregate';
import { AuthResponse } from '../../domain/types/auth-tokens.type';
import { RefreshTokenPayload } from '../../domain/types/refresh-token-payload';
import { TokenFamily } from '../../domain/value-objects';
import { AdminLoginCommand } from '../commands/admin-login.command';
import { IAuthAdminGateway, AdminIdentityDto } from '../contracts/auth-admin.gateway.interface';
import { IJwtService } from '../contracts/jwt-token.service.interface';
import { IPasswordService } from '../contracts/password.service.interface';
import { AuthLoggerService } from '../services/auth-logger.service';

@Injectable()
export class AdminLoginUseCase {
  constructor(
    private readonly adminGateway: IAuthAdminGateway,
    private readonly adminApi: IAdminApi,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly jwtService: IJwtService,
    private readonly passwordService: IPasswordService,
    private readonly authRepo: IAuthRepository,
    private readonly authLoggerService: AuthLoggerService,
  ) {}

  async execute(command: AdminLoginCommand): Promise<AuthResponse> {
    const { phoneNumber, password, tokenFamily, browserInfo, ipAddress } = command;

    // 1. Format/clean phone number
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

    // 2. Verify admin identity & credentials
    const admin = await this.validateAdmin(formattedPhone, password, ipAddress, browserInfo);

    // 3. Fetch permission scopes
    const scopes = await this.adminApi.getScopes(admin.id);

    // 4. Audit: Update login metadata
    await this.authRepo.updateLoginInfo(UserId.fromString(admin.id), ipAddress);

    // 5. Sign access token with admin-specific payload
    const jti = uuidV4();
    const accessToken = await this.jwtService.signAsyncAccessToken({
      userId: admin.id,
      userRole: admin.role,
      adminId: admin.adminId,
      scopes,
      jti,
    });

    // 6. Generate & persist refresh token
    const refreshTokenPayload: RefreshTokenPayload = {
      userId: admin.id,
      tokenFamily: tokenFamily || uuidV4(),
    };
    const refreshToken = await this.createRefreshToken(refreshTokenPayload, browserInfo, ipAddress);

    // 7. Audit: log successful admin login
    await this.authLoggerService.logAdminLoginSuccess(admin.id, ipAddress, browserInfo);

    return {
      accessToken,
      refreshToken,
      user: {
        id: admin.id,
        email: admin.email,
        phoneNumber: admin.phoneNumber,
        name: admin.name || '',
        role: admin.role,
        preferredLanguage: admin.preferredLanguage,
        hasCompletedOnboarding: admin.hasCompletedOnboarding,
        phoneVerified: admin.phoneVerified,
        customerId: admin.customerId,
        supplierId: admin.supplierId,
        type: admin.type,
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

  private async validateAdmin(
    phoneNumber: string,
    password: string,
    ipAddress?: string,
    browserInfo?: string,
  ): Promise<AdminIdentityDto> {
    const admin = await this.adminGateway.findByPhoneNumber(phoneNumber);

    if (!admin || admin.deletedAt) {
      await this.authLoggerService.logAdminLoginFailed(phoneNumber, 'Failed login', ipAddress);
      throw new InvalidPhoneOrPasswordException();
    }

    if (!admin.isActive || admin.isSuspended) {
      await this.authLoggerService.logAdminLoginFailed(phoneNumber, 'Failed login', ipAddress);
      throw new AdminInactiveException();
    }

    if (admin.passwordHash === null) {
      throw new PasswordNotSetException();
    }

    const isPasswordValid = await this.passwordService.compare(password, admin.passwordHash);

    if (!isPasswordValid) {
      await this.authLoggerService.logAdminLoginFailed(phoneNumber, 'Failed login', ipAddress);
      throw new InvalidPhoneOrPasswordException();
    }

    return admin;
  }
}



