import { IsString, IsOptional, IsInt, IsBoolean } from 'class-validator';

export class CreateDepartmentDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsInt()
  escalationTimeoutMinutes?: number;
}

export class UpdateDepartmentDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsInt()
  escalationTimeoutMinutes?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export interface DepartmentResponseDto {
  id: string;
  name: string;
  description: string | null;
  escalationTimeoutMinutes: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
