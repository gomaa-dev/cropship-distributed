import { Controller, NotFoundException } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AdminQueryService } from '../../application/queries/admin-query.service';
import { ManageAdminUseCase } from '../../application/use-cases/management/manage-admin.use-case';
import {
  AdminForceLogoutDto,
  ChangeAdminRoleDto,
  CreateAdminDto,
  DeactivateAdminDto,
  UpdateAdminOrganizationDto,
  UpdateAdminPermissionsDto,
  UpdateAdminProfileDto,
} from '@shared/dtos/admin/admin-management.dtos';
import { ListAdminsQueryDto } from '@shared/dtos/admin/requests/admin-list.query.dto';

export interface AdminActorPayload {
  actorId?: string;
}

export interface AdminTargetPayload {
  id: string;
  actorId?: string;
}

export interface AdminSubordinateQueryPayload {
  id: string;
  page?: number;
  limit?: number;
}

@Controller()
export class AdminManagementGrpcController {
  constructor(
    private readonly manageAdminUseCase: ManageAdminUseCase,
    private readonly adminQueryService: AdminQueryService,
  ) {}

  @GrpcMethod('AdminService', 'AdminAdminManagementGetMe')
  async getMe(data: { userId: string }) {
    const admin = await this.adminQueryService.getByUserId(data.userId);
    if (!admin) {
      throw new NotFoundException('Admin profile not found');
    }
    return admin;
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementUpdateMe')
  async updateMe(data: UpdateAdminProfileDto & { userId: string }) {
    const admin = await this.adminQueryService.getByUserId(data.userId);
    if (!admin) {
      throw new NotFoundException('Admin profile not found');
    }
    await this.manageAdminUseCase.updateProfile(admin.id, data);
    return { success: true, message: 'Admin profile updated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementGetAdmins')
  async getAdmins(data: ListAdminsQueryDto) {
    return this.adminQueryService.getAdmins(data);
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementCreateAdmin')
  async createAdmin(data: CreateAdminDto & AdminActorPayload) {
    const actorId = data.actorId || 'system';
    const id = await this.manageAdminUseCase.create({
      ...data,
      actorId,
    });
    return { success: true, id };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementGetAdminById')
  async getAdminById(data: { id: string }) {
    return this.adminQueryService.getById(data.id);
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementUpdateProfile')
  async updateProfile(data: UpdateAdminProfileDto & AdminTargetPayload) {
    await this.manageAdminUseCase.updateProfile(data.id, data);
    return { success: true, message: 'Admin profile updated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementUpdateOrganization')
  async updateOrganization(data: UpdateAdminOrganizationDto & AdminTargetPayload) {
    await this.manageAdminUseCase.updateOrganization(data.id, data);
    return { success: true, message: 'Admin organization updated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementChangeRole')
  async changeRole(data: ChangeAdminRoleDto & AdminTargetPayload) {
    const actorId = data.actorId || 'system';
    await this.manageAdminUseCase.changeRole(data.id, data.newRole, actorId);
    return { success: true, message: 'Admin role changed' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementUpdatePermissions')
  async updatePermissions(data: UpdateAdminPermissionsDto & AdminTargetPayload) {
    const actorId = data.actorId || 'system';
    await this.manageAdminUseCase.updatePermissions(data.id, data.permissions, actorId);
    return { success: true, message: 'Admin permissions updated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementActivateAdmin')
  async activateAdmin(data: AdminTargetPayload) {
    const actorId = data.actorId || 'system';
    await this.manageAdminUseCase.activate(data.id, actorId);
    return { success: true, message: 'Admin activated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementDeactivateAdmin')
  async deactivateAdmin(data: DeactivateAdminDto & AdminTargetPayload) {
    const actorId = data.actorId || 'system';
    await this.manageAdminUseCase.deactivate(data.id, data.reason, actorId);
    return { success: true, message: 'Admin deactivated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementForceLogout')
  async forceLogout(data: AdminForceLogoutDto & AdminTargetPayload) {
    const actorId = data.actorId || 'system';
    await this.manageAdminUseCase.forceLogout(data.id, actorId, data.reason);
    return { success: true, message: 'Admin sessions revoked' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementResetPassword')
  async resetPassword(data: AdminTargetPayload) {
    const actorId = data.actorId || 'system';
    await this.manageAdminUseCase.resetPassword(data.id, actorId);
    return { success: true, message: 'Admin password reset initiated' };
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementGetSubordinates')
  async getSubordinates(data: { id: string }) {
    return this.adminQueryService.getSubordinates(data.id);
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementGetCases')
  async getCases(data: AdminSubordinateQueryPayload) {
    return this.adminQueryService.getCases(data.id, data.page, data.limit);
  }

  @GrpcMethod('AdminService', 'AdminAdminManagementGetAdminActions')
  async getAdminActions(data: AdminSubordinateQueryPayload) {
    return this.adminQueryService.getAdminActions(data.id, data.page, data.limit);
  }
}
