import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

export class PhoneRegisterRequestDto {
  /**
   * User phone number
   * @example "+201012345678"
   */
  @ApiProperty({
    description: 'User phone number (will be formatted to international format)',
    required: true,
    example: '+201012345678',
  })
  @IsNotEmpty({ message: 'Phone number is required' })
  @NormalizePhone()
  phoneNumber: string;

  /**
   * User password must contain at least 1 number and 1 letter
   * @example "abc123456"
   */
  @ApiProperty({
    description: 'Create a new user password',
    required: true,
    example: 'abc123456',
  })
  @IsString()
  @MinLength(8, { message: 'Password must have length of at least 8' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: 'Password must contain at least 1 number and 1 letter',
  })
  password: string;

  /**
   * Proof of Work Solution
   */
  @ApiProperty({
    description: 'Proof of Work Solution',
    required: true,
  })
  @IsNotEmpty()
  @IsObject()
  powSolution: any;

  /**
   * Cloudflare Turnstile token
   */
  @ApiProperty({
    description: 'Cloudflare Turnstile token',
    required: false,
  })
  @IsOptional()
  @IsString()
  turnstileToken?: string;

  /**
   * User full name
   */
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  name?: string;

  /**
   * User email address
   */
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  email?: string;

  /**
   * User role
   */
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  role?: string;

  /**
   * Customer type (e.g. HOTEL, CONSUMER)
   */
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  customerType?: string;
}
