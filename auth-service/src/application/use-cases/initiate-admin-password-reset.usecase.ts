import { Injectable, Logger } from '@nestjs/common';

import { TokenInitiator, TokenType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { ITokenRepository } from '../../domain/contracts/token.repository.interface';
import { UserNotFoundException } from '../../domain/exceptions/auth.exceptions';
import { Token } from '../../domain/aggregates/token.aggregate';
import { InitiateAdminPasswordResetCommand } from '../commands/initiate-admin-password-reset.command';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { ITokenService } from '../contracts/token.service.interface';

@Injectable()
export class InitiateAdminPasswordResetUsecase {
  protected readonly logger = new Logger(InitiateAdminPasswordResetUsecase.name);

  constructor(
    private readonly tokenRepo: ITokenRepository,
    private readonly userGateway: IAuthUserGateway,
    private readonly tokenService: ITokenService,
  ) {}

  async execute(command: InitiateAdminPasswordResetCommand): Promise<void> {
    const { userId } = command;
    const userIdVo = UserId.fromString(userId);

    // 1. Find user
    const user = await this.userGateway.findById(userIdVo);
    if (!user) throw new UserNotFoundException({ userId });

    // 2. Invalidate any existing password reset tokens
    const existingResetTokens = await this.tokenRepo.findAllActiveByUser(
      userIdVo,
      TokenType.PASSWORD_RESET,
    );
    if (existingResetTokens.length > 0) {
      existingResetTokens.forEach((t) => t.invalidate());
      await this.tokenRepo.saveMany(existingResetTokens);
    }

    // 3. Generate new reset token with ADMIN initiator
    const token = this.tokenService.generateToken();
    const resetToken = Token.createPasswordReset({
      userId: userIdVo,
      email: user.email,
      token: token,
      initiatedBy: TokenInitiator.ADMIN,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour TTL
      ipAddress: null, // Admin-initiated resets don't have an IP address
    });
    await this.tokenRepo.save(resetToken);

    this.logger.log({ userId }, `Admin-initiated password reset for user ${userId}`);
  }
}
