// ../../application/use-cases/refresh-token.use-case.ts
import { Injectable, Logger } from '@nestjs/common';
import { v4 as uuidV4 } from 'uuid';

import { RevocationReason } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import {
  InvalidTokenException,
  TokenReuseDetectedException,
} from '../../domain/exceptions/auth.exceptions';
import { UserToken } from '../../domain/aggregates/user-token.aggregate';
import { AuthTokens } from '../../domain/types/auth-tokens.type';
import { RefreshTokenContent } from '../../domain/types/refresh-token-content';
import { RefreshTokenPayload } from '../../domain/types/refresh-token-payload';
import { RefreshTokenCommand } from '../commands/refresh-token.command';
import { IAdminApi } from '@shared/contracts/admin/api/admin-api.interface';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IJwtService } from '../contracts/jwt-token.service.interface';

@Injectable()
export class RefreshTokenUseCase {
  protected readonly logger = new Logger(RefreshTokenUseCase.name);

  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly adminApi: IAdminApi,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly jwtTokenService: IJwtService,
  ) {}

  async execute(command: RefreshTokenCommand): Promise<AuthTokens> {
    const { refreshToken, browserInfo, ipAddress } = command;

    // 1. Verify and Extract Payload (Service handles secrets internally)
    const content: RefreshTokenContent =
      await this.jwtTokenService.verifyAsyncRefreshToken(refreshToken);
    const payload: RefreshTokenPayload = this.jwtTokenService.getRefreshPayload(content);

    // 2. Domain Validation & Reuse Detection
    const currentToken = await this.validateAndRevokeIfCompromised(
      refreshToken,
      payload,
      ipAddress,
    );

    // 3. Prepare Identity Data
    const userRole = await this.userGateway.findUserRoleById(UserId.fromString(payload.userId));

    let adminId: string | undefined;
    let scopes: string[] | undefined;

    const admin = await this.adminApi.findAdminByUserId(payload.userId);
    if (admin) {
      adminId = admin.id;
      scopes = await this.adminApi.getScopes(payload.userId);
    }

    // 4. Generate New Tokens
    const jti = uuidV4();
    const accessToken = await this.jwtTokenService.signAsyncAccessToken({
      userId: payload.userId,
      userRole: userRole || 'CUSTOMER',
      adminId,
      scopes,
      jti,
    });

    const newRefreshTokenString = await this.jwtTokenService.signAsyncRefreshToken(payload);

    // 5. Rotate & Create New Aggregate (Atomic Domain Step)
    currentToken.rotate(newRefreshTokenString);

    const newToken = UserToken.create({
      userId: UserId.fromString(payload.userId),
      refreshToken: newRefreshTokenString,
      tokenFamily: currentToken.tokenFamily,
      expiresAt: this.jwtTokenService.getRefreshTokenExpirationDate(),
      browserInfo: browserInfo || null,
      ipAddress: ipAddress || null,
    });

    // 6. Persistence (Handled via Repository/Outbox)
    await this.userTokenRepo.saveMany([currentToken, newToken]);

    return {
      accessToken,
      refreshToken: newRefreshTokenString,
    };
  }

  private async validateAndRevokeIfCompromised(
    refreshToken: string,
    payload: RefreshTokenPayload,
    ipAddress?: string,
  ): Promise<UserToken> {
    const token = await this.userTokenRepo.findByRefreshToken(refreshToken);

    if (!token) throw new InvalidTokenException({ refreshToken });

    // Reuse Detection (Token already rotated)
    if (!token.isValid) {
      const family = await this.userTokenRepo.findActiveByFamily(token.tokenFamily);

      family.forEach((t) => t.revoke(RevocationReason.REUSE_DETECTED));
      token.reportCompromise(RevocationReason.REUSE_DETECTED, ipAddress || null);

      await this.userTokenRepo.saveMany([...family, token]);

      this.logger.warn({ userId: payload.userId, tokenFamily: payload.tokenFamily }, `Token reuse detected - User: ${payload.userId}, Family: ${payload.tokenFamily}`);
      throw new TokenReuseDetectedException();
    }

    // Expiration Check
    if (token.expiresAt < new Date()) {
      token.revoke(RevocationReason.EXPIRED);
      await this.userTokenRepo.save(token);
      throw new InvalidTokenException({ refreshToken });
    }

    return token;
  }
}

