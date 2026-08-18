import { Injectable, Logger } from '@nestjs/common';

import { RevocationReason, TokenInitiator, TokenType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ITokenRepository } from '../../domain/contracts/token.repository.interface';
import { IUserTokenRepository } from '../../domain/contracts/user-token.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/auth.exceptions';
import { Token } from '../../domain/aggregates/token.aggregate';
import { InitiateSystemPasswordResetCommand } from '../commands/initiate-system-password-reset.command';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { ITokenService } from '../contracts/token.service.interface';

@Injectable()
export class InitiateSystemPasswordResetUsecase {
  protected readonly logger = new Logger(InitiateSystemPasswordResetUsecase.name);

  constructor(
    private readonly tokenRepo: ITokenRepository,
    private readonly userTokenRepo: IUserTokenRepository,
    private readonly userGateway: IAuthUserGateway,
    private readonly tokenService: ITokenService,
  ) {}

  async execute(command: InitiateSystemPasswordResetCommand) {
    const { userId, reason } = command;
    const userIdVo = UserId.fromString(userId);

    // 1. Find user
    const user = await this.userGateway.findById(userIdVo);
    if (!user) throw new UserNotFoundException({ userId });

    // 2. Revoke all active sessions immediately — can't wait for reset completion
    const activeTokens = await this.userTokenRepo.findAllActiveByUser(userIdVo);
    if (activeTokens.length > 0) {
      activeTokens.forEach((ut) => ut.revoke(RevocationReason.SUSPICIOUS_ACTIVITY));
      await this.userTokenRepo.saveMany(activeTokens);
    }

    // 3. Invalidate any existing password reset tokens
    const existingResetTokens = await this.tokenRepo.findAllActiveByUser(
      userIdVo,
      TokenType.PASSWORD_RESET,
    );
    if (existingResetTokens.length > 0) {
      existingResetTokens.forEach((t) => t.invalidate());
      await this.tokenRepo.saveMany(existingResetTokens);
    }

    // 4. Generate new reset token with SYSTEM initiator
    const token = this.tokenService.generateToken();
    const resetToken = Token.createPasswordReset({
      userId: userIdVo,
      email: user.email,
      token: token,
      initiatedBy: TokenInitiator.SYSTEM,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour TTL
      ipAddress: null, // System-initiated resets don't have an IP address
    });
    await this.tokenRepo.save(resetToken);

    this.logger.warn({ userId, reason }, `System-initiated password reset for user ${userId} — reason: ${reason}`);
  }
}
