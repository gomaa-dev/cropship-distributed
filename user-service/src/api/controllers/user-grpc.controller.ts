import { Controller, Inject } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { CreateUserUseCase } from '../../application/use-cases/create-user.usecase';
import { UpdateUserProfileUseCase } from '../../application/use-cases/update-user-profile.usecase';
import { ActivateUserUseCase } from '../../application/use-cases/activate-user.usecase';
import { DeactivateUserUseCase } from '../../application/use-cases/deactivate-user.usecase';
import { DeleteUserUseCase } from '../../application/use-cases/delete-user.usecase';
import { RestoreDeletedUserUseCase } from '../../application/use-cases/restore-deleted-user.usecase';
import { ForceLogoutUserUseCase } from '../../application/use-cases/force-logout-user.usecase';
import { AdminUpdateUserUseCase } from '../../application/use-cases/admin-update-user.usecase';
import { AdminResetUserPasswordUseCase } from '../../application/use-cases/admin-reset-user-password.usecase';
import { AdminUnlockUserUseCase } from '../../application/use-cases/admin-unlock-user.usecase';
import { AdminVerifyEmailUseCase } from '../../application/use-cases/admin-verify-email.usecase';
import { AdminVerifyPhoneUseCase } from '../../application/use-cases/admin-verify-phone.usecase';
import { AdminDeleteUserUseCase } from '../../application/use-cases/admin-delete-user.usecase';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';

@Controller()
export class UserGrpcController {
  constructor(
    @Inject('USER_REPOSITORY') private readonly userRepo: IUserRepository,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly updateUserProfileUseCase: UpdateUserProfileUseCase,
    private readonly activateUserUseCase: ActivateUserUseCase,
    private readonly deactivateUserUseCase: DeactivateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
    private readonly restoreDeletedUserUseCase: RestoreDeletedUserUseCase,
    private readonly forceLogoutUserUseCase: ForceLogoutUserUseCase,
    private readonly adminUpdateUserUseCase: AdminUpdateUserUseCase,
    private readonly adminResetUserPasswordUseCase: AdminResetUserPasswordUseCase,
    private readonly adminUnlockUserUseCase: AdminUnlockUserUseCase,
    private readonly adminVerifyEmailUseCase: AdminVerifyEmailUseCase,
    private readonly adminVerifyPhoneUseCase: AdminVerifyPhoneUseCase,
    private readonly adminDeleteUserUseCase: AdminDeleteUserUseCase,
  ) {}

  @GrpcMethod('UserService', 'CreateUser')
  async createUser(data: any) {
    const user = await this.createUserUseCase.execute({
      email: data.email || null,
      passwordHash: data.password || null,
      name: data.first_name + ' ' + data.last_name,
      phoneNumber: data.phone || null,
      role: (data.role || 'CUSTOMER') as any,
    });
    return this.mapUserToResponse(user);
  }

  @GrpcMethod('UserService', 'FindUserById')
  async findUserById(data: any) {
    const user = await this.userRepo.findById(UserId.fromString(data.user_id));
    if (!user) {
      throw new Error(`User not found: ${data.user_id}`);
    }
    return this.mapUserToResponse(user);
  }

  @GrpcMethod('UserService', 'UpdateUserProfile')
  async updateUserProfile(data: any) {
    const user = await this.updateUserProfileUseCase.execute(UserId.fromString(data.user_id), {
      name: data.first_name + ' ' + data.last_name,
      phoneNumber: data.phone,
    });
    return this.mapUserToResponse(user);
  }

  @GrpcMethod('UserService', 'ActivateUser')
  async activateUser(data: any) {
    await this.activateUserUseCase.execute(UserId.fromString(data.user_id));
    return {};
  }

  @GrpcMethod('UserService', 'DeactivateUser')
  async deactivateUser(data: any) {
    await this.deactivateUserUseCase.execute(UserId.fromString('admin'), UserId.fromString(data.user_id));
    return {};
  }

  @GrpcMethod('UserService', 'DeleteUser')
  async deleteUser(data: any) {
    await this.deleteUserUseCase.execute(UserId.fromString(data.user_id));
    return {};
  }

  @GrpcMethod('UserService', 'RestoreDeletedUser')
  async restoreDeletedUser(data: any) {
    await this.restoreDeletedUserUseCase.execute(UserId.fromString('admin'), UserId.fromString(data.user_id));
    return {};
  }

  @GrpcMethod('UserService', 'ForceLogoutUser')
  async forceLogoutUser(data: any) {
    await this.forceLogoutUserUseCase.execute({
      adminId: 'admin',
      targetUserId: data.user_id,
      revocationReason: 'Forced logout by system'
    });
    return {};
  }

  @GrpcMethod('UserService', 'AdminUpdateUser')
  async adminUpdateUser(data: any) {
    const user = await this.adminUpdateUserUseCase.execute(UserId.fromString('admin'), UserId.fromString(data.user_id), {
      email: data.email,
      phoneNumber: data.phone,
      name: data.first_name + ' ' + data.last_name,
      role: data.role as any,
      isActive: data.is_active as any,
    });
    return this.mapUserToResponse(user);
  }

  @GrpcMethod('UserService', 'AdminResetUserPassword')
  async adminResetUserPassword(data: any) {
    await this.adminResetUserPasswordUseCase.execute('admin', data.user_id);
    return {};
  }

  @GrpcMethod('UserService', 'AdminUnlockUser')
  async adminUnlockUser(data: any) {
    await this.adminUnlockUserUseCase.execute({
      targetUserId: data.user_id
    });
    return {};
  }

  @GrpcMethod('UserService', 'AdminVerifyEmail')
  async adminVerifyEmail(data: any) {
    await this.adminVerifyEmailUseCase.execute(UserId.fromString('admin'), UserId.fromString(data.user_id));
    return {};
  }

  @GrpcMethod('UserService', 'AdminVerifyPhone')
  async adminVerifyPhone(data: any) {
    await this.adminVerifyPhoneUseCase.execute(UserId.fromString('admin'), UserId.fromString(data.user_id));
    return {};
  }

  @GrpcMethod('UserService', 'AdminDeleteUser')
  async adminDeleteUser(data: any) {
    await this.adminDeleteUserUseCase.execute(UserId.fromString('admin'), UserId.fromString(data.user_id));
    return {};
  }

  private mapUserToResponse(user: any) {
    const nameParts = (user.name || '').split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    return {
      id: user.id.value,
      email: user.email || '',
      phone: user.phoneNumber || '',
      first_name: firstName,
      last_name: lastName,
      role: user.role,
      is_active: user.isActive,
      is_email_verified: user.emailVerified,
      is_phone_verified: user.phoneVerified,
      created_at: user.createdAt.toISOString(),
      updated_at: user.updatedAt.toISOString(),
    };
  }
}
