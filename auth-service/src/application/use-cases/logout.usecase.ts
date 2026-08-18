import { Injectable } from '@nestjs/common';

import { RevocationReason } from '@shared/domain/enums';

import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import { InvalidTokenException } from '../../domain/exceptions/auth.exceptions';
import { IJwtService } from '../contracts/jwt-token.service.interface';
import { ITokenBlocklistService } from '../contracts/token-blocklist.service.interface';
import { LogoutCommand } from '../commands';

@Injectable()
export class LogoutUseCase {
  constructor(
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly tokenBlocklistService: ITokenBlocklistService,
    private readonly jwtTokenService: IJwtService,
  ) {}

  async execute(command: LogoutCommand): Promise<void> {
    const { refreshToken, accessToken } = command;

    const token = await this.userTokenRepo.findByRefreshToken(refreshToken);

    if (!token || !token.isValid) {
      throw new InvalidTokenException({ token });
    }

    // Block access token in Redis if provided
    if (accessToken) {
      const decoded = this.jwtTokenService.decodeAccessToken(accessToken);
      if (decoded && decoded.jti && decoded.exp) {
        const now = Math.floor(Date.now() / 1000);
        const ttl = decoded.exp - now;
        if (ttl > 0) {
          await this.tokenBlocklistService.blockToken(decoded.jti, ttl);
        }
      }
    }

    token.revoke(RevocationReason.LOGOUT);

    await this.userTokenRepo.save(token);
  }
}
