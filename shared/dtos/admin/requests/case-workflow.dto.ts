import { IsString, IsEnum, IsOptional, IsBoolean, IsArray } from 'class-validator';
import { CaseStatus } from '@modules/admin/domain/enums/case-status.enum';

export class TransitionStatusDto {
  @IsEnum(CaseStatus)
  newStatus: CaseStatus;

  @IsString()
  reason: string;
}

export class AddCommentDto {
  @IsString()
  content: string;

  @IsOptional()
  @IsBoolean()
  isInternal?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  attachments?: string[];
}

export class ResolveCaseDto {
  @IsString()
  resolutionNotes: string;
}
