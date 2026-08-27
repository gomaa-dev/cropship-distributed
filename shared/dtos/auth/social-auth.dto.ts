import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SocialAuthRequestDto {
  @ApiProperty({ example: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjY3Z...' })
  @IsString()
  @IsNotEmpty()
  readonly idToken: string;
}
