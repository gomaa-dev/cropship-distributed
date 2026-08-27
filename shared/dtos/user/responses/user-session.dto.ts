import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * UserSession DTO
 * Represents an active user session (refresh token)
 */
export class UserSessionDto {
  @ApiProperty()
  readonly id: string;

  @ApiPropertyOptional()
  readonly browserInfo?: string;

  @ApiPropertyOptional()
  readonly ipAddress?: string;

  @ApiProperty()
  readonly createdAt: Date;

  @ApiProperty()
  readonly lastUsedAt: Date;

  @ApiProperty()
  readonly expiresAt: Date;
}
