import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { UserCountry, UserRole } from '@shared/domain/enums';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

import { AdminUpdateUserCommand } from '@modules/user/application/commands/admin-update-user.command';

/**
 * UpdateUser Request DTO
 * Defines the contract for API request body/query
 */
export class AdminUpdateUserRequestDto {
  @ApiProperty({
    description: 'Name',
    required: false,
    example: 'John Updated',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'Role',
    required: false,
    enum: UserRole,
    example: UserRole.CUSTOMER,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiProperty({
    description: 'IsActive',
    required: false,
    example: false,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({
    description: 'Country',
    required: false,
    enum: UserCountry,
    example: UserCountry.EG,
  })
  @IsOptional()
  @IsEnum(UserCountry)
  country?: UserCountry;

  @ApiProperty({
    description: 'Phone number',
    required: false,
    example: '+201234567890',
  })
  @IsOptional()
  @IsString()
  @NormalizePhone()
  phoneNumber?: string;

  @ApiProperty({
    description: 'Preferred language',
    required: false,
    example: 'ar',
  })
  @IsOptional()
  @IsString()
  preferredLanguage?: string;

  @ApiProperty({
    description: 'Timezone',
    required: false,
    example: 'Africa/Cairo',
  })
  @IsOptional()
  @IsString()
  timezone?: string;

  toCommand(): AdminUpdateUserCommand {
    return { ...this };
  }
}
