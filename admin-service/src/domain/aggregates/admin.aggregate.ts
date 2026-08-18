import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { ActionType } from '../enums/action-type.enum';
import { AdminRole, PermissionScope } from '../enums/admin-role.enum';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import {
  AdminCreatedEvent,
  AdminDeactivatedEvent,
  AdminForcedUserLogoutEvent,
  AdminReactivatedEvent,
  AdminRequestedUserPasswordResetEvent,
  AdminRequestedUserReactivationEvent,
  AdminRequestedUserSuspensionEvent,
} from '../events/admin-management.events';
import { InsufficientPermissionsException } from '../exceptions/admin.exceptions';
import { DepartmentId } from '../value-objects/department-id.vo';
import { PermissionSet } from '../value-objects/permission-set.vo';
import { AdminAction } from './admin-action.entity';

export interface AdminProps {
  id: AdminId;
  userId: UserId;
  displayName: string;
  avatarUrl: string | null;
  role: AdminRole;
  permissions: PermissionScope[];
  departmentId: DepartmentId | null;
  reportsToId: AdminId | null;
  isActive: boolean;
  lastActiveAt: Date | null;
  deactivatedAt: Date | null;
  deactivatedBy: AdminId | null;
  version: number;
}

export class Admin extends BaseAggregateRoot<AdminProps> {
  private _permissionSet: PermissionSet;
  private _newActions: AdminAction[] = [];

  private constructor(private readonly _props: AdminProps) {
    super();
    this._permissionSet = PermissionSet.from(_props.role, _props.permissions);
  }

  static create(data: {
    userId: UserId;
    displayName: string;
    role: AdminRole;
    createdBy: AdminId;
    avatarUrl?: string;
    departmentId?: DepartmentId;
    reportsToId?: AdminId;
    permissions?: PermissionScope[];
  }): Admin {
    const admin = new Admin({
      id: AdminId.create(),
      userId: data.userId,
      displayName: data.displayName,
      role: data.role,
      avatarUrl: data.avatarUrl || null,
      departmentId: data.departmentId || null,
      reportsToId: data.reportsToId || null,
      permissions: data.permissions || [],
      isActive: true,
      lastActiveAt: null,
      deactivatedAt: null,
      deactivatedBy: null,
      version: 1,
    });

    const aggregateId = admin.id.toString();
    admin.addEvent(
      new AdminCreatedEvent(aggregateId, {
        displayName: admin.displayName,
        role: admin.role,
        createdBy: data.createdBy.toString(),
      }),
    );

    return admin;
  }

  static rehydrate(props: AdminProps): Admin {
    return new Admin(props);
  }

  // ==================== GETTERS ====================

  get newActions(): AdminAction[] {
    return [...this._newActions];
  }

  clearNewActions(): void {
    this._newActions = [];
  }

  override get id(): AdminId {
    return this._props.id;
  }

  get userId(): UserId {
    return this._props.userId;
  }

  get displayName(): string {
    return this._props.displayName;
  }

  get role(): AdminRole {
    return this._props.role;
  }

  get avatarUrl(): string | null {
    return this._props.avatarUrl;
  }

  get departmentId(): DepartmentId | null {
    return this._props.departmentId;
  }

  get reportsToId(): AdminId | null {
    return this._props.reportsToId;
  }

  get permissions(): PermissionScope[] {
    return this._props.permissions;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get lastActiveAt(): Date | null {
    return this._props.lastActiveAt;
  }

  get deactivatedAt(): Date | null {
    return this._props.deactivatedAt;
  }

  get deactivatedBy(): AdminId | null {
    return this._props.deactivatedBy;
  }

  override get version(): number {
    return this._props.version;
  }

  override getOriginalState(): AdminProps {
    return { ...this._props };
  }

  // ==================== DOMAIN LOGIC ====================

  hasPermission(scope: PermissionScope): boolean {
    if (!this._props.isActive) return false;
    return this._permissionSet.hasPermission(scope);
  }

  checkPermission(scope: PermissionScope): void {
    if (!this.hasPermission(scope)) {
      throw new InsufficientPermissionsException(scope);
    }
  }

  updateProfile(data: { displayName?: string; avatarUrl?: string }): void {
    if (data.displayName) this._props.displayName = data.displayName;
    if (data.avatarUrl !== undefined) this._props.avatarUrl = data.avatarUrl;
    this.touch();
  }

  changeRole(newRole: AdminRole, newPermissions?: PermissionScope[]): void {
    this._props.role = newRole;
    if (newPermissions) {
      this._props.permissions = newPermissions;
    }
    this._permissionSet = PermissionSet.from(this._props.role, this._props.permissions);
    this.touch();
  }

  updatePermissions(permissions: PermissionScope[]): void {
    this._props.permissions = permissions;
    this._permissionSet = PermissionSet.from(this._props.role, this._props.permissions);
    this.touch();
  }

  assignDepartment(departmentId: DepartmentId): void {
    this._props.departmentId = departmentId;
    this.touch();
  }

  setManager(reportsToId: AdminId): void {
    this._props.reportsToId = reportsToId;
    this.touch();
  }

  deactivate(byAdminId: AdminId, reason: string): void {
    if (!this._props.isActive) return;

    this._props.isActive = false;
    this._props.deactivatedAt = new Date();
    this._props.deactivatedBy = byAdminId;
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new AdminDeactivatedEvent(aggregateId, {
        targetId: this.userId.value,
        reason,
        deactivatedBy: byAdminId.toString(),
      }),
    );
  }

  activate(byAdminId: AdminId): void {
    if (this._props.isActive) return;

    this._props.isActive = true;
    this._props.deactivatedAt = null;
    this._props.deactivatedBy = null;
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new AdminReactivatedEvent(aggregateId, {
        targetId: this.userId.value,
        reactivatedBy: byAdminId.toString(),
      }),
    );
  }

  recordActivity(): void {
    this._props.lastActiveAt = new Date();
    this.touch();
  }

  recordAction(data: {
    actionType: ActionType;
    targetType: string;
    targetId: string;
    reason?: string;
    metadata?: any;
    ipAddress?: string;
    userAgent?: string;
    success?: boolean;
    errorMessage?: string;
  }): void {
    const action = AdminAction.create({
      adminId: this.id,
      ...data,
    });
    this._newActions.push(action);
    this.touch();
  }

  forceLogoutUser(targetUserId: UserId, reason: string): void {
    this.addEvent(
      new AdminForcedUserLogoutEvent(this.id.toString(), {
        adminId: this.userId.value,
        targetUserId: targetUserId.value,
        reason,
      }),
    );
  }

  requestUserPasswordReset(targetUserId: UserId): void {
    this.addEvent(
      new AdminRequestedUserPasswordResetEvent(this.id.toString(), {
        adminId: this.userId.value,
        targetUserId: targetUserId.value,
      }),
    );
  }

  suspendUser(targetUserId: UserId, reason?: string): void {
    this.addEvent(
      new AdminRequestedUserSuspensionEvent(this.id.toString(), {
        adminId: this.userId.value,
        targetUserId: targetUserId.value,
        reason,
      }),
    );
  }

  reactivateUser(targetUserId: UserId): void {
    this.addEvent(
      new AdminRequestedUserReactivationEvent(this.id.toString(), {
        adminId: this.userId.value,
        targetUserId: targetUserId.value,
      }),
    );
  }

  private touch(): void {
    // version increment handled by repo strategy
  }

  toObject(): AdminProps {
    return { ...this._props };
  }
}


