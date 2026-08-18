import { AdminEntitySchema } from 'generated/zod';
import { AdminRole, PermissionScope } from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { Admin, AdminProps } from '../../../domain/aggregates/admin.aggregate';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';

export interface AdminPersistenceProps {
  id: string;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  role: AdminRole;
  permissions: PermissionScope[];
  departmentId: string | null;
  reportsToId: string | null;
  isActive: boolean;
  lastActiveAt: Date | null;
  deactivatedAt: Date | null;
  deactivatedBy: string | null;
  version: number;
}

export class AdminPersistenceMapper {
  static toDomain(raw: any): Admin {
    const validated = AdminEntitySchema.parse(raw);

    const props: AdminProps = {
      id: AdminId.fromString(validated.id),
      userId: UserId.fromString(validated.userId),
      displayName: validated.displayName,
      avatarUrl: validated.avatarUrl,
      role: validated.role as AdminRole,
      permissions: (validated.permissions || []) as PermissionScope[],
      departmentId: validated.departmentId ? DepartmentId.fromString(validated.departmentId) : null,
      reportsToId: validated.reportsToId ? AdminId.fromString(validated.reportsToId) : null,
      isActive: validated.isActive,
      lastActiveAt: validated.lastActiveAt,
      deactivatedAt: validated.deactivatedAt,
      deactivatedBy: validated.deactivatedBy ? AdminId.fromString(validated.deactivatedBy) : null,
      version: (validated as any).version || 1,
    };

    return Admin.rehydrate(props);
  }

  static toDomainMany(raw: unknown[]): Admin[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(admin: Admin): AdminPersistenceProps {
    return {
      id: admin.id.toString(),
      userId: admin.userId.value,
      displayName: admin.displayName,
      avatarUrl: admin.avatarUrl,
      role: admin.role,
      permissions: admin.permissions,
      departmentId: admin.departmentId ? admin.departmentId.toString() : null,
      reportsToId: admin.reportsToId ? admin.reportsToId.toString() : null,
      isActive: admin.isActive,
      lastActiveAt: admin.lastActiveAt,
      deactivatedAt: admin.deactivatedAt,
      deactivatedBy: admin.deactivatedBy ? admin.deactivatedBy.toString() : null,
      version: admin.version,
    };
  }
}
