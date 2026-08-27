import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ProcessGdprErasureDto {
  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
