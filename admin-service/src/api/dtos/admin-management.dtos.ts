import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  ValidateIf,
} from 'class-validator';

import { AdminRole, PermissionScope } from '@shared/domain/enums';

export class CreateAdminDto {
  @ApiProperty({ example: 'admin@cropship.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ enum: AdminRole, example: AdminRole.OPERATIONS })
  @IsEnum(AdminRole)
  role: AdminRole;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsUUID()
  @IsOptional()
  departmentId?: string;
}

export class UpdateAdminProfileDto {
  @ApiProperty({ example: 'John Doe', required: false })
  @IsString()
  @IsOptional()
  displayName?: string;

  @ApiProperty({ example: 'https://avatar.com/jdoe.png', required: false })
  @IsString()
  @IsOptional()
  avatarUrl?: string;
}

export class UpdateAdminOrganizationDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsUUID()
  @IsOptional()
  departmentId?: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsUUID()
  @IsOptional()
  @ValidateIf((o) => o.reportsToId !== null)
  reportsToId?: string | null;
}

export class ChangeAdminRoleDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  @IsNotEmpty()
  adminId: string;

  @ApiProperty({ enum: AdminRole, example: AdminRole.SUPER_ADMIN })
  @IsEnum(AdminRole)
  newRole: AdminRole;
}

export class DeactivateAdminDto {
  @ApiProperty({ example: 'No longer with company' })
  @IsString()
  @IsNotEmpty()
  reason: string;
}

export class UpdateAdminPermissionsDto {
  @IsEnum(PermissionScope, { each: true })
  permissions: PermissionScope[];
}

export class AdminForceLogoutDto {
  @IsOptional()
  @IsString()
  reason?: string;
}
