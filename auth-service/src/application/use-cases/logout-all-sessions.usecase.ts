import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import ms from 'ms';

import { RevocationReason } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { authConfig } from '@shared/config/auth.config';

import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import { ITokenBlocklistService } from '../contracts/token-blocklist.service.interface';
import { LogoutAllSessionsCommand } from '../commands';

@Injectable()
export class LogoutAllSessionsUseCase {
  constructor(
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly tokenBlocklistService: ITokenBlocklistService,
    @Inject(authConfig.KEY)
    private readonly config: ConfigType<typeof authConfig>,
  ) {}

  async execute(command: LogoutAllSessionsCommand): Promise<number> {
    const { userId, revocationReason } = command;
    const userIdVo = UserId.fromString(userId);
    const reason = (revocationReason as RevocationReason) || RevocationReason.LOGOUT_ALL;

    // 1. Fetch all active tokens
    const tokens = await this.userTokenRepo.findAllActiveByUser(userIdVo);

    if (tokens.length === 0) {
      // Even if no active refresh tokens in DB, we still set valid_since in Redis
      // to invalidate any lingering access tokens.
      await this.setValidSince(userId);
      return 0;
    }

    // 2. Perform business logic on each aggregate
    tokens.forEach((token) => {
      token.revoke(reason);
    });

    // 3. Save all changes in DB
    await this.userTokenRepo.saveMany(tokens);

    // 4. Set valid_since in Redis
    await this.setValidSince(userId);

    return tokens.length;
  }

  private async setValidSince(userId: string): Promise<void> {
    const now = Math.floor(Date.now() / 1000);
    const ttl = Math.ceil(ms(this.config.access.expiresIn) / 1000);
    await this.tokenBlocklistService.setUserValidSince(userId, now, ttl);
  }
}
