import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { IAuthAPI } from '@modules/auth/shared/api/auth-api.interface';
import { IUserQueryService } from '../../application/contracts/user-query.service.interface';
import { DeleteUserUseCase, UpdateUserProfileUseCase } from '../../application/use-cases';
import { ChangePasswordRequestDto } from '@shared/dtos/user/requests/change-password.request.dto';
import { UpdateUserRequestDto } from '@shared/dtos/user/requests/update-user.request.dto';

export interface UserContextPayload {
  userId: string;
}

/**
 * User Self Controller
 * Handles gRPC requests for the currently authenticated user's own profile
 */
@Controller()
export class MeGrpcController {
  constructor(
    private readonly updateUserProfileUseCase: UpdateUserProfileUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
    private readonly userQueryService: IUserQueryService,
    private readonly authAPI: IAuthAPI,
  ) {}

  @GrpcMethod('UserService', 'GetMe')
  async getMe(data: UserContextPayload) {
    return this.userQueryService.getCompleteById(UserId.fromString(data.userId));
  }

  @GrpcMethod('UserService', 'MeGetReferralLink')
  async getReferralLink(data: UserContextPayload) {
    const profile = await this.userQueryService.getCompleteById(UserId.fromString(data.userId));
    return {
      referralCode: profile.referralCode || null,
      inviteLink: profile.inviteLink || null,
    };
  }

  @GrpcMethod('UserService', 'UpdateMe')
  async updateMe(data: UpdateUserRequestDto & UserContextPayload) {
    return await this.updateUserProfileUseCase.execute(UserId.fromString(data.userId), {
      name: data.name,
      phoneNumber: data.phoneNumber,
      preferredLanguage: data.preferredLanguage as any,
      hasCompletedOnboarding: data.hasCompletedOnboarding,
      email: data.email,
    });
  }

  @GrpcMethod('UserService', 'DeleteMe')
  async deleteMe(data: UserContextPayload) {
    await this.deleteUserUseCase.execute(UserId.fromString(data.userId));
  }

  @GrpcMethod('UserService', 'MeChangePassword')
  async changePassword(data: ChangePasswordRequestDto & UserContextPayload) {
    await this.authAPI.changePassword(data.userId, data.currentPassword, data.newPassword);
  }
}
