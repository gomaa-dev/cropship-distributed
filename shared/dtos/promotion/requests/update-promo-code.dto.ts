import { IsOptional, IsInt, IsDateString, IsBoolean, Min } from 'class-validator';

export class UpdatePromoCodeDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  maxUsesTotal?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  maxUsesPerCustomer?: number;

  @IsOptional()
  @IsDateString()
  validUntil?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
