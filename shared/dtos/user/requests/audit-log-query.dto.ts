import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

/**
 * AuditLogQuery DTO
 * Handles filtering and pagination for user audit logs
 */
export class AuditLogQueryDto {
  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  readonly page?: number = 1;

  @ApiPropertyOptional({ minimum: 1, default: 10 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  readonly limit?: number = 10;

  @ApiPropertyOptional()
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  readonly startDate?: Date;

  @ApiPropertyOptional()
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  readonly endDate?: Date;

  @ApiPropertyOptional({ enum: ['critical', 'security', 'activity'] })
  @IsEnum(['critical', 'security', 'activity'])
  @IsOptional()
  readonly category?: 'critical' | 'security' | 'activity';

  toQuery(userId: string) {
    return {
      userId,
      page: this.page,
      limit: this.limit,
      startDate: this.startDate,
      endDate: this.endDate,
      category: this.category,
    };
  }
}
