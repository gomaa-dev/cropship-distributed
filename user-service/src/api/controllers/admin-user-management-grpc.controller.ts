import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { IUserQueryService } from '../../application/contracts/user-query.service.interface';
import { UserDtoMapper } from '../../application/mappers/user-dto.mapper';
import { AdminUserActivityQueryService } from '../../application/services/admin-user-activity-query.service';
import { AdminUserAuditQueryService } from '../../application/services/admin-user-audit-query.service';
import { AdminUserSessionQueryService } from '../../application/services/admin-user-session-query.service';
import { ActivateUserUseCase } from '../../application/use-cases/activate-user.usecase';
import { AdminDeleteUserUseCase } from '../../application/use-cases/admin-delete-user.usecase';
import { AdminResetUserPasswordUseCase } from '../../application/use-cases/admin-reset-user-password.usecase';
import { AdminUnlockUserUseCase } from '../../application/use-cases/admin-unlock-user.usecase';
import { AdminUpdateUserUseCase } from '../../application/use-cases/admin-update-user.usecase';
import { AdminVerifyEmailUseCase } from '../../application/use-cases/admin-verify-email.usecase';
import { AdminVerifyPhoneUseCase } from '../../application/use-cases/admin-verify-phone.usecase';
import { CreateUserUseCase } from '../../application/use-cases/create-user.usecase';
import { DeactivateUserUseCase } from '../../application/use-cases/deactivate-user.usecase';
import { ForceLogoutUserUseCase } from '../../application/use-cases/force-logout-user.usecase';
import { RestoreDeletedUserUseCase } from '../../application/use-cases/restore-deleted-user.usecase';
import {
  ActivityQueryDto,
  AdminUpdateUserRequestDto,
  AuditLogQueryDto,
  CreateUserRequestDto,
  ForceLogoutRequestDto,
  ListUsersRequestDto,
  SessionsQueryDto,
} from '@shared/dtos/user';

export interface AdminUserTargetPayload {
  adminId?: string;
  id: string;
}

export interface AdminUserUnlockPayload {
  id: string;
}

@Controller()
export class AdminUserManagementGrpcController {
  constructor(
    private readonly userQueryService: IUserQueryService,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly adminUpdateUserUseCase: AdminUpdateUserUseCase,
    private readonly adminDeleteUserUseCase: AdminDeleteUserUseCase,
    private readonly restoreDeletedUserUseCase: RestoreDeletedUserUseCase,
    private readonly activateUserUseCase: ActivateUserUseCase,
    private readonly deactivateUserUseCase: DeactivateUserUseCase,
    private readonly adminResetUserPasswordUseCase: AdminResetUserPasswordUseCase,
    private readonly forceLogoutUserUseCase: ForceLogoutUserUseCase,
    private readonly adminUnlockUserUseCase: AdminUnlockUserUseCase,
    private readonly adminVerifyEmailUseCase: AdminVerifyEmailUseCase,
    private readonly adminVerifyPhoneUseCase: AdminVerifyPhoneUseCase,
    private readonly adminUserAuditQueryService: AdminUserAuditQueryService,
    private readonly adminUserSessionQueryService: AdminUserSessionQueryService,
    private readonly adminUserActivityQueryService: AdminUserActivityQueryService,
  ) {}

  @GrpcMethod('UserService', 'AdminUserManagementCreateUser')
  async createUser(data: CreateUserRequestDto) {
    const user = await this.createUserUseCase.execute({
      email: data.email,
      password: data.password,
      name: data.name,
      phoneNumber: data.phoneNumber,
      role: data.role,
    });
    return UserDtoMapper.toPublicDto(user);
  }

  @GrpcMethod('UserService', 'AdminUserManagementListUsers')
  async listUsers(data: ListUsersRequestDto) {
    return await this.userQueryService.list(data as any);
  }

  @GrpcMethod('UserService', 'AdminUserManagementGetUserById')
  async getUserById(data: { id: string }) {
    return await this.userQueryService.getPublicById(UserId.fromString(data.id));
  }

  @GrpcMethod('UserService', 'AdminUserManagementGetAuditLog')
  async getAuditLog(data: AuditLogQueryDto & { id: string }) {
    return await this.adminUserAuditQueryService.getAuditLog(data.id, data);
  }

  @GrpcMethod('UserService', 'AdminUserManagementGetSessions')
  async getSessions(data: SessionsQueryDto & { id: string }) {
    return await this.adminUserSessionQueryService.getActiveSessions(data.id, data);
  }

  @GrpcMethod('UserService', 'AdminUserManagementGetActivity')
  async getActivity(data: ActivityQueryDto & { id: string }) {
    return await this.adminUserActivityQueryService.getActivityHistory(data.id, data);
  }

  @GrpcMethod('UserService', 'AdminUserManagementAdminUpdateUserById')
  async adminUpdateUserById(data: AdminUpdateUserRequestDto & AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    const targetId = data.id;

    return await this.adminUpdateUserUseCase.execute(
      UserId.fromString(adminId),
      UserId.fromString(targetId),
      {
        name: data.name,
        role: data.role,
        isActive: data.isActive,
        country: data.country,
        phoneNumber: data.phoneNumber,
        preferredLanguage: data.preferredLanguage,
        timezone: data.timezone,
      }
    );
  }

  @GrpcMethod('UserService', 'AdminUserManagementAdminDeleteUserById')
  async adminDeleteUserById(data: AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    const targetId = data.id;

    await this.adminDeleteUserUseCase.execute(
      UserId.fromString(adminId),
      UserId.fromString(targetId),
    );
  }

  @GrpcMethod('UserService', 'AdminUserManagementDeactivateUserById')
  async deactivateUserById(data: AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    const targetId = data.id;

    await this.deactivateUserUseCase.execute(
      UserId.fromString(adminId),
      UserId.fromString(targetId),
    );
  }

  @GrpcMethod('UserService', 'AdminUserManagementRestoreDeletedUserById')
  async restoreDeletedUserById(data: AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    const targetId = data.id;

    return await this.restoreDeletedUserUseCase.execute(
      UserId.fromString(adminId),
      UserId.fromString(targetId),
    );
  }

  @GrpcMethod('UserService', 'AdminUserManagementActivateUserById')
  async activateUserById(data: { id: string }) {
    return await this.activateUserUseCase.execute(UserId.fromString(data.id));
  }

  @GrpcMethod('UserService', 'AdminUserManagementUnlockUserById')
  async unlockUserById(data: { id: string }) {
    await this.adminUnlockUserUseCase.execute({
      targetUserId: data.id,
    });
  }

  @GrpcMethod('UserService', 'AdminUserManagementVerifyEmailById')
  async verifyEmailById(data: AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    await this.adminVerifyEmailUseCase.execute(
      UserId.fromString(adminId),
      UserId.fromString(data.id),
    );
  }

  @GrpcMethod('UserService', 'AdminUserManagementVerifyPhoneById')
  async verifyPhoneById(data: AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    await this.adminVerifyPhoneUseCase.execute(
      UserId.fromString(adminId),
      UserId.fromString(data.id),
    );
  }

  @GrpcMethod('UserService', 'AdminUserManagementForceLogout')
  async forceLogout(data: ForceLogoutRequestDto & AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    await this.forceLogoutUserUseCase.execute({
      targetUserId: data.id,
      adminId,
      reason: data.reason,
    });
  }

  @GrpcMethod('UserService', 'AdminUserManagementResetUserPassword')
  async resetUserPassword(data: AdminUserTargetPayload) {
    const adminId = data.adminId || 'system';
    await this.adminResetUserPasswordUseCase.execute(adminId, data.id);
  }
}
