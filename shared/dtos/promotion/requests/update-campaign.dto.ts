import { IsString, IsOptional, IsArray, IsEnum, IsDateString, IsInt, Min } from 'class-validator';
import { UserCountry, CustomerType } from '@shared/domain/enums';

export class UpdateCampaignDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  targetSegment?: string[];

  @IsOptional()
  @IsArray()
  @IsEnum(UserCountry, { each: true })
  targetCountries?: UserCountry[];

  @IsOptional()
  @IsArray()
  @IsEnum(CustomerType, { each: true })
  targetCustomerTypes?: CustomerType[];

  @IsOptional()
  @IsString()
  totalBudget?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  maxRedemptions?: number;

  @IsOptional()
  @IsDateString()
  startsAt?: string;

  @IsOptional()
  @IsDateString()
  endsAt?: string;
}
