import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';
import { UpdateUserCommand } from '@modules/user/application/commands/update-user.command';

/**
 * UpdateUser Request DTO
 * Defines the contract for API request body/query
 */
export class UpdateUserRequestDto {
  @ApiProperty({ description: 'Email' })
  @IsOptional()
  @IsEmail({}, { message: 'Must be a valid email' })
  email?: string;

  @ApiProperty({ description: 'Name', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @MinLength(2)
  name?: string;

  @ApiProperty({ description: 'Flag to mark onboarding as completed' })
  @IsOptional()
  @IsBoolean()
  hasCompletedOnboarding?: boolean;

  @ApiProperty({ description: 'Phone number (Use verification flow to update)', required: false })
  @IsOptional()
  @IsString()
  @NormalizePhone()
  phoneNumber?: string;

  @ApiProperty({
    description: 'Preferred language',
    required: false,
    enum: ['en', 'ar'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['en', 'ar'])
  preferredLanguage?: string;

  toCommand(): UpdateUserCommand {
    return { ...this };
  }
}
