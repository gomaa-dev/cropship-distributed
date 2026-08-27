import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { NormalizePhone } from '@shared/common/decorators/normalize-phone.decorator';

export class ResetPasswordDto {
  /**
   * User phone number
   */
  @ApiProperty({
    example: '+201012345678',
    description: 'Phone number of the account to reset',
    type: String,
  })
  @IsNotEmpty()
  @NormalizePhone()
  phoneNumber: string;

  /**
   * The OTP code sent to the user
   */
  @ApiProperty({
    example: '123456',
    description: 'The OTP code received on the mobile phone',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  code: string;

  /**
   * New password
   */
  @ApiProperty({
    example: 'NewSecurePassword123!',
    description: 'New password for the account',
    type: String,
    minLength: 8,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  newPassword: string;
}
