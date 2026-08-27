import { AdminRole, PermissionScope } from '@modules/admin/domain/enums/admin-role.enum';

export interface AdminResponseDto {
  id: string;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  role: AdminRole;
  permissions: PermissionScope[];
  departmentId: string | null;
  departmentName: string | null;
  reportsToId: string | null;
  reportsToName: string | null;
  isActive: boolean;
  lastActiveAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminListResponseDto {
  items: AdminResponseDto[];
  total: number;
  page: number;
  limit: number;
}
