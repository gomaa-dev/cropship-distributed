import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RejectPaymentDto {
  @ApiProperty({
    description: 'The reason for rejecting the payment',
    example: 'Screenshot is illegible',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  reason: string;
}
