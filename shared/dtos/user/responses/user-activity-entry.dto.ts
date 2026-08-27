import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * UserActivityEntry DTO
 * Represents a single activity entry for a user
 */
export class UserActivityEntryDto {
  @ApiProperty()
  readonly id: string;

  @ApiProperty()
  readonly action: string;

  @ApiProperty()
  readonly timestamp: Date;

  @ApiProperty()
  readonly category: 'security' | 'activity';

  @ApiPropertyOptional()
  readonly ipAddress?: string;

  @ApiPropertyOptional({ type: 'object', additionalProperties: true })
  readonly metadata?: Record<string, any>;
}
