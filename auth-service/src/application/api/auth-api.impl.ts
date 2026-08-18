import { Injectable } from '@nestjs/common';

import { RevocationReason } from '@shared/domain/enums';

import { UserId } from '@shared/domain/value-object/user-id.vo';

import { IAuthAPI } from '@shared/contracts/auth/api/auth-api.interface';

import { ChangePasswordUseCase } from '../use-cases/change-password.usecase';
import { InitiateAdminPasswordResetUsecase } from '../use-cases/initiate-admin-password-reset.usecase';
import { LogoutAllSessionsUseCase } from '../use-cases/logout-all-sessions.usecase';

@Injectable()
export class AuthAPI implements IAuthAPI {
  constructor(
    private readonly logoutAllSessionsUsecase: LogoutAllSessionsUseCase,
    private readonly initiateAdminPasswordResetUsecase: InitiateAdminPasswordResetUsecase,
    private readonly changePasswordUseCase: ChangePasswordUseCase,
  ) {}

  async logoutAllSessions(userId: string, revocationReason?: RevocationReason): Promise<number> {
    return await this.logoutAllSessionsUsecase.execute({ userId, revocationReason });
  }

  async initiatePasswordReset(userId: string): Promise<void> {
    await this.initiateAdminPasswordResetUsecase.execute({ userId });
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    await this.changePasswordUseCase.execute({
      userId: UserId.fromString(userId),
      currentPassword,
      newPassword,
    });
  }
}


