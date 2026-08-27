import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class VerifyPhoneDto {
  @IsNotEmpty()
  @IsString()
  @Length(6, 6, { message: 'Verification code must be 6 digits' })
  @Matches(/^\d{6}$/, { message: 'Verification code must be exactly 6 digits' })
  code: string;
}
