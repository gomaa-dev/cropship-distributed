import { AdminRole, PermissionScope } from '../enums/admin-role.enum';

export class PermissionSet {
  private static readonly ROLE_DEFAULTS: Record<AdminRole, PermissionScope[]> = {
    [AdminRole.SUPER_ADMIN]: Object.values(PermissionScope),
    [AdminRole.OPERATIONS_LEAD]: [
      PermissionScope.CUSTOMER_VIEW,
      PermissionScope.CUSTOMER_EDIT,
      PermissionScope.CUSTOMER_DELETE,
      PermissionScope.SUPPLIER_VIEW,
      PermissionScope.SUPPLIER_VERIFY,
      PermissionScope.SUPPLIER_SUSPEND,
      PermissionScope.ORDER_VIEW,
      PermissionScope.ORDER_CANCEL,
      PermissionScope.ORDER_REFUND,
      PermissionScope.REFUND_REQUEST,
      PermissionScope.REFUND_APPROVE,
      PermissionScope.ADMIN_VIEW,
      PermissionScope.REPORTS_VIEW,
      PermissionScope.REPORTS_EXPORT,
    ],
    [AdminRole.OPERATIONS]: [
      PermissionScope.CUSTOMER_VIEW,
      PermissionScope.CUSTOMER_EDIT,
      PermissionScope.SUPPLIER_VIEW,
      PermissionScope.SUPPLIER_VERIFY,
      PermissionScope.SUPPLIER_SUSPEND,
      PermissionScope.ORDER_VIEW,
      PermissionScope.ORDER_CANCEL,
      PermissionScope.REFUND_REQUEST,
    ],
    [AdminRole.SUPPORT]: [
      PermissionScope.CUSTOMER_VIEW,
      PermissionScope.CUSTOMER_EDIT,
      PermissionScope.ORDER_VIEW,
    ],
    [AdminRole.FINANCE]: [
      PermissionScope.PAYMENT_VIEW,
      PermissionScope.ORDER_VIEW,
      PermissionScope.ORDER_REFUND,
      PermissionScope.REFUND_REQUEST,
      PermissionScope.REFUND_APPROVE,
      PermissionScope.REPORTS_VIEW,
      PermissionScope.REPORTS_EXPORT,
    ],
    [AdminRole.CONTENT]: [
      PermissionScope.CONTENT_MODERATE,
      PermissionScope.CONTENT_DELETE,
    ],
    [AdminRole.MARKETING]: [
      PermissionScope.PROMO_VIEW,
      PermissionScope.PROMO_CREATE,
      PermissionScope.PROMO_EDIT,
      PermissionScope.PROMO_PUBLISH,
    ],
    [AdminRole.VIEWER]: [
      PermissionScope.CUSTOMER_VIEW,
      PermissionScope.SUPPLIER_VIEW,
      PermissionScope.ORDER_VIEW,
      PermissionScope.PAYMENT_VIEW,
      PermissionScope.PROMO_VIEW,
      PermissionScope.CONFIG_VIEW,
      PermissionScope.ADMIN_VIEW,
      PermissionScope.REPORTS_VIEW,
    ],
  };

  private constructor(
    private readonly role: AdminRole,
    private readonly extraPermissions: PermissionScope[],
  ) {}

  static from(role: AdminRole, extraPermissions: PermissionScope[] = []): PermissionSet {
    return new PermissionSet(role, extraPermissions);
  }

  hasPermission(scope: PermissionScope): boolean {
    if (this.role === AdminRole.SUPER_ADMIN) return true;
    return (
      PermissionSet.ROLE_DEFAULTS[this.role].includes(scope) ||
      this.extraPermissions.includes(scope)
    );
  }

  get effectivePermissions(): PermissionScope[] {
    const defaults = PermissionSet.ROLE_DEFAULTS[this.role];
    const combined = new Set([...defaults, ...this.extraPermissions]);
    return Array.from(combined);
  }

  get roleValue(): AdminRole {
    return this.role;
  }

  get extraPermissionsValue(): PermissionScope[] {
    return [...this.extraPermissions];
  }
}
