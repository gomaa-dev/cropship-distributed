import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

export class ForgotPasswordDto {
  /**
   * User phone number
   */
  @ApiProperty({
    example: '+201012345678',
    description: 'Phone number to request password reset',
    type: String,
  })
  @IsNotEmpty()
  @NormalizePhone()
  phoneNumber: string;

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
}

