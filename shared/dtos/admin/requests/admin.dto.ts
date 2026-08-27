import { IsString, IsEnum, IsOptional, IsArray, IsUUID, IsUrl, IsEmail } from 'class-validator';
import { AdminRole, PermissionScope } from '@modules/admin/domain/enums/admin-role.enum';

export class CreateAdminDto {
  @IsUUID()
  userId: string;

  @IsEmail()
  email: string;

  @IsString()
  displayName: string;

  @IsEnum(AdminRole)
  role: AdminRole;

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;

  @IsOptional()
  @IsUUID()
  departmentId?: string;

  @IsOptional()
  @IsUUID()
  reportsToId?: string;

  @IsOptional()
  @IsArray()
  @IsEnum(PermissionScope, { each: true })
  permissions?: PermissionScope[];
}

export class UpdateAdminDto {
  @IsOptional()
  @IsString()
  displayName?: string;

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;

  @IsOptional()
  @IsEnum(AdminRole)
  role?: AdminRole;

  @IsOptional()
  @IsArray()
  @IsEnum(PermissionScope, { each: true })
  permissions?: PermissionScope[];
}

export class DeactivateAdminDto {
  @IsString()
  reason: string;
}
