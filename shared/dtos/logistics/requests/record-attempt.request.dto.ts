import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class RecordAttemptRequestDto {
  @ApiProperty({ enum: ['SUCCESS', 'FAILED'] })
  @IsEnum(['SUCCESS', 'FAILED'])
  @IsNotEmpty()
  outcome: 'SUCCESS' | 'FAILED';

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  failureReason?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
