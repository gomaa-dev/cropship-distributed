import { AdminRole, PermissionScope } from '../../domain/enums/prisma-enums';

export interface CreateAdminCommand {
  userId: string;
  displayName: string;
  role: AdminRole;
  avatarUrl?: string;
  departmentId?: string;
  reportsToId?: string;
  permissions?: PermissionScope[];
}
