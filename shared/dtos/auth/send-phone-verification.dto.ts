import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

export class SendPhoneVerificationDto {
  @ApiProperty({
    description: 'Phone number to send verification code to',
    required: true,
    example: '+201234567890',
  })
  @IsNotEmpty()
  @NormalizePhone()
  phoneNumber: string;

  @ApiProperty({
    description: 'User ID for existing user verification',
    required: false,
    example: 'clh1234567890',
  })
  @ApiProperty({
    description: 'IP address of the request',
    required: false,
    example: '192.0.2.1',
  })
  @IsOptional()
  @IsString()
  ipAddress?: string;
}
