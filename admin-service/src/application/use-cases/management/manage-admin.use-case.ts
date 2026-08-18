import { Inject, Injectable } from '@nestjs/common';

import { AdminRole, PermissionScope, UserRole } from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { IAdminRepository } from '../../../domain/contracts/admin.repository.interface';
import {
  AdminExistsException,
  AdminNotFoundException,
  InvalidAdminManagementCommandException,
} from '../../../domain/exceptions/admin.exceptions';
import { Admin } from '../../../domain/aggregates/admin.aggregate';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';
import { IAdminUserGateway } from '../../contracts/admin-user.gateway.interface';

export interface AdminManagementCommand {
  adminId?: string;
  userId?: string;
  email?: string;
  name?: string;
  displayName?: string;
  role?: AdminRole;
  departmentId?: string;
  reportsToId?: string | null;
  permissions?: PermissionScope[];
  reason?: string;
  actorId: string;
}

@Injectable()
export class ManageAdminUseCase {
  constructor(
    @Inject(IAdminRepository)
    private readonly adminRepository: IAdminRepository,
    @Inject(IAdminUserGateway)
    private readonly userGateway: IAdminUserGateway,
  ) {}

  async updateProfile(
    adminId: string,
    data: { displayName?: string; avatarUrl?: string },
  ): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.updateProfile(data);
    await this.adminRepository.save(admin);
  }

  async updateOrganization(
    adminId: string,
    data: { departmentId?: string; reportsToId?: string | null },
  ): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    if (data.departmentId) {
      admin.assignDepartment(DepartmentId.fromString(data.departmentId));
    }

    if (data.reportsToId !== undefined) {
      admin.setManager(data.reportsToId ? AdminId.fromString(data.reportsToId) : (null as any));
    }

    await this.adminRepository.save(admin);
  }

  async create(command: AdminManagementCommand, context?: TransactionContext): Promise<string> {
    if (!command.name || !command.role) {
      throw new InvalidAdminManagementCommandException(
        'Name and role are required for creating an admin',
      );
    }

    let userId: UserId;

    if (command.userId) {
      userId = UserId.fromString(command.userId);
    } else if (command.email) {
      // 1. Check if user already exists or create it via User Gateway
      const user = await this.userGateway.getOrCreateUserByEmail({
        email: command.email,
        name: command.name,
        role: UserRole.ADMIN,
      });
      userId = UserId.fromString(user.id);
    } else {
      userId = UserId.create();
    }

    if (await this.adminRepository.findByUserId(userId)) {
      throw new AdminExistsException(userId.value);
    }

    const ALL_SCOPES = Object.values(PermissionScope) as PermissionScope[];

    // 2. Create admin aggregate
    const admin = Admin.create({
      userId: userId,
      displayName: command.name,
      role: command.role,
      createdBy: command.actorId ? AdminId.fromString(command.actorId) : AdminId.create(),
      departmentId: command.departmentId
        ? DepartmentId.fromString(command.departmentId)
        : undefined,
      permissions: ALL_SCOPES,
    });

    await this.adminRepository.save(admin, context);

    return admin.id.value;
  }

  async changeRole(adminId: string, newRole: AdminRole, actorId: string): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.changeRole(newRole);
    await this.adminRepository.save(admin);
  }

  async deactivate(adminId: string, reason: string, actorId: string): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.deactivate(AdminId.fromString(actorId), reason);
    await this.adminRepository.save(admin);
  }

  async activate(adminId: string, actorId: string): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.activate(AdminId.fromString(actorId));
    await this.adminRepository.save(admin);
  }

  async updatePermissions(
    adminId: string,
    permissions: PermissionScope[],
    actorId: string,
  ): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.updatePermissions(permissions);
    await this.adminRepository.save(admin);
  }

  async forceLogout(adminId: string, actorId: string, reason?: string): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.forceLogoutUser(admin.userId, reason || 'Force logout by admin');
    await this.adminRepository.save(admin);
  }

  async resetPassword(adminId: string, actorId: string): Promise<void> {
    const admin = await this.adminRepository.findById(AdminId.fromString(adminId));
    if (!admin) throw new AdminNotFoundException(adminId);

    admin.requestUserPasswordReset(admin.userId);
    await this.adminRepository.save(admin);
  }
}



