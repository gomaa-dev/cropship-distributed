import { IsString, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { CaseType, CasePriority } from '@modules/admin/domain/enums/case-status.enum';

export class CreateCaseDto {
  @IsEnum(CaseType)
  type: CaseType;

  @IsEnum(CasePriority)
  @IsOptional()
  priority?: CasePriority;

  @IsString()
  subjectType: string;

  @IsString()
  subjectId: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsUUID()
  departmentId?: string;
}

export class AssignCaseDto {
  @IsUUID()
  assignToId: string;
}
