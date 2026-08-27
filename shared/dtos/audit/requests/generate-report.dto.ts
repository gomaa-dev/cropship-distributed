import { IsEnum, IsDate, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export enum ComplianceReportType {
  SOC2 = 'SOC2',
  GDPR_ARTICLE_30 = 'GDPR_ARTICLE_30',
  INTERNAL_REVIEW = 'INTERNAL_REVIEW',
}

export class GenerateReportDto {
  @IsEnum(ComplianceReportType)
  type: ComplianceReportType;

  @Type(() => Date)
  @IsDate()
  startDate: Date;

  @Type(() => Date)
  @IsDate()
  endDate: Date;

  @IsOptional()
  @IsString()
  notes?: string;
}
