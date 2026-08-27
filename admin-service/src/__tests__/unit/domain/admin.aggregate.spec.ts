import { AdminId } from '@shared/domain/value-object/admin-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { AdminRole, PermissionScope } from '@modules/admin/domain/enums/admin-role.enum';
import { Admin } from '@modules/admin/domain/models/admin.aggregate';
import { DepartmentId } from '@modules/admin/domain/value-objects/department-id.vo';

describe('Admin Aggregate', () => {
  const userId = UserId.create();
  const createdBy = AdminId.create();

  it('should create an active admin', () => {
    const admin = Admin.create({
      userId,
      displayName: 'Test Admin',
      role: AdminRole.SUPPORT,
      createdBy,
    });

    expect(admin.isActive).toBe(true);
    expect(admin.role).toBe(AdminRole.SUPPORT);
    expect(admin.displayName).toBe('Test Admin');
  });

  it('should check permissions correctly', () => {
    const admin = Admin.create({
      userId,
      displayName: 'Support Admin',
      role: AdminRole.SUPPORT,
      createdBy,
    });

    expect(admin.hasPermission(PermissionScope.CUSTOMER_VIEW)).toBe(true);
    expect(admin.hasPermission(PermissionScope.ADMIN_CREATE)).toBe(false);
  });

  it('should update permissions', () => {
    const admin = Admin.create({
      userId,
      displayName: 'Custom Admin',
      role: AdminRole.VIEWER,
      createdBy,
    });

    expect(admin.hasPermission(PermissionScope.CUSTOMER_EDIT)).toBe(false);

    admin.updatePermissions([PermissionScope.CUSTOMER_EDIT]);
    expect(admin.hasPermission(PermissionScope.CUSTOMER_EDIT)).toBe(true);
  });

  it('should assign department', () => {
    const admin = Admin.create({
      userId,
      displayName: 'Dept Admin',
      role: AdminRole.SUPPORT,
      createdBy,
    });
    const deptId = DepartmentId.create();

    admin.assignDepartment(deptId);
    expect(admin.departmentId?.equals(deptId)).toBe(true);
  });

  it('should set manager', () => {
    const admin = Admin.create({
      userId,
      displayName: 'Subordinate Admin',
      role: AdminRole.SUPPORT,
      createdBy,
    });
    const managerId = AdminId.create();

    admin.setManager(managerId);
    expect(admin.reportsToId?.equals(managerId)).toBe(true);
  });

  it('should deactivate admin', () => {
    const admin = Admin.create({
      userId,
      displayName: 'To Be Deactivated',
      role: AdminRole.SUPPORT,
      createdBy,
    });
    const deactivatorId = AdminId.create();

    admin.deactivate(deactivatorId, 'Policy violation');

    expect(admin.isActive).toBe(false);
    expect(admin.hasPermission(PermissionScope.CUSTOMER_VIEW)).toBe(false);
  });
});
