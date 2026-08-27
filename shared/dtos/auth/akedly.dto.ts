import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

export class SendOtpDto {
  @ApiProperty({
    description: 'User phone number (will be formatted to international format)',
    required: true,
    example: '+201012345678',
  })
  @IsNotEmpty({ message: 'Phone number is required' })
  @NormalizePhone()
  phoneNumber: string;

  @ApiProperty({
    description: 'Proof of Work Solution',
    required: true,
  })
  @IsNotEmpty()
  @IsObject()
  powSolution: any;

  @ApiProperty({
    description: 'Cloudflare Turnstile token',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  turnstileToken: string;
}

export class VerifyOtpDto {
  @ApiProperty({
    description: 'Transaction Request ID from send-otp response',
    required: true,
  })
  @IsNotEmpty()
  @IsString()
  transactionReqID: string;

  @ApiProperty({
    description: 'The OTP code entered by the user',
    required: true,
    example: '123456',
  })
  @IsNotEmpty()
  @IsString()
  otp: string;
}
