import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

/** Describes the information needed to authenticate an User to the application */
export class LoginDto {
  /**
   * User email or phone number
   * @example "user@example.com"
   */
  @ApiProperty({
    description: 'Login user phone number',
    required: true,
    example: '+201012345678',
  })
  @IsNotEmpty()
  @IsString()
  @NormalizePhone()
  phoneNumber: string;

  /**
   * User password
   * @example "abc123456"
   */
  @ApiProperty({
    description: 'Login user password',
    required: true,
    example: 'abc123456',
  })
  @IsNotEmpty()
  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  ipAddress?: string;

  @IsOptional()
  @IsString()
  browserInfo?: string;

  @IsOptional()
  @IsString()
  tokenFamily?: string;
}

export class AdminLoginDto {
  @ApiProperty({
    description: 'Login admin phone number',
    required: true,
    example: '+201012345678',
  })
  @IsNotEmpty()
  @IsString()
  @NormalizePhone()
  phoneNumber: string;

  @ApiProperty({
    description: 'Login admin password',
    required: true,
    example: 'abc123456',
  })
  @IsNotEmpty()
  @IsString()
  password: string;
}
