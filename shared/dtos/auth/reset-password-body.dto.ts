import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ResetPasswordBodyDto {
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
