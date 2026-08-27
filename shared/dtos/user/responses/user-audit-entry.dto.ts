import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * UserAuditEntry DTO
 * Represents a single entry in the user's combined audit log
 */
export class UserAuditEntryDto {
  @ApiProperty()
  readonly id: string;

  @ApiProperty()
  readonly eventType: string;

  @ApiProperty({ enum: ['critical', 'security', 'activity'] })
  readonly category: 'critical' | 'security' | 'activity';

  @ApiProperty()
  readonly timestamp: Date;

  @ApiPropertyOptional()
  readonly performedBy?: string;

  @ApiPropertyOptional()
  readonly entityId?: string;

  @ApiPropertyOptional({ type: 'object', additionalProperties: true })
  readonly metadata?: Record<string, any>;
}
