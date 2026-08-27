import { AdminRole, PermissionScope } from '@modules/admin/domain/enums/admin-role.enum';
import { PermissionSet } from '@modules/admin/domain/value-objects/permission-set.vo';

describe('PermissionSet', () => {
  it('should grant all permissions to SUPER_ADMIN', () => {
    const set = PermissionSet.from(AdminRole.SUPER_ADMIN);
    expect(set.hasPermission(PermissionScope.ADMIN_CREATE)).toBe(true);
    expect(set.hasPermission(PermissionScope.CUSTOMER_DELETE)).toBe(true);
  });

  it('should grant default permissions for SUPPORT role', () => {
    const set = PermissionSet.from(AdminRole.SUPPORT);
    expect(set.hasPermission(PermissionScope.CUSTOMER_VIEW)).toBe(true);
    expect(set.hasPermission(PermissionScope.ORDER_VIEW)).toBe(true);
    expect(set.hasPermission(PermissionScope.ADMIN_CREATE)).toBe(false);
  });

  it('should grant additive permissions', () => {
    const set = PermissionSet.from(AdminRole.SUPPORT, [PermissionScope.ADMIN_VIEW]);
    expect(set.hasPermission(PermissionScope.CUSTOMER_VIEW)).toBe(true);
    expect(set.hasPermission(PermissionScope.ADMIN_VIEW)).toBe(true);
  });

  it('should return effective permissions', () => {
    const set = PermissionSet.from(AdminRole.SUPPORT, [PermissionScope.CUSTOMER_VIEW]);
    const effective = set.effectivePermissions;
    expect(effective).toContain(PermissionScope.CUSTOMER_VIEW);
    expect(effective).toContain(PermissionScope.ORDER_VIEW);
    // Ensure no duplicates
    const counts = effective.filter((p: any) => p === PermissionScope.CUSTOMER_VIEW).length;
    expect(counts).toBe(1);
  });
});
