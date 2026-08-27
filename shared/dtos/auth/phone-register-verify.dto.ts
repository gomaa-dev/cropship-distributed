import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

export class PhoneRegisterVerifyDto {
  /**
   * User phone number
   * @example "+201012345678"
   */
  @ApiProperty({
    description: 'User phone number',
    required: true,
    example: '+201012345678',
  })
  @IsNotEmpty({ message: 'Phone number is required' })
  @NormalizePhone()
  phoneNumber: string;

  /**
   * 6-digit verification code
   * @example "123456"
   */
  @ApiProperty({
    description: '6-digit verification code',
    required: true,
    example: '123456',
  })
  @IsNotEmpty({ message: 'Code is required' })
  @IsString()
  @Length(6, 6, { message: 'Code must be exactly 6 digits' })
  code: string;
}
