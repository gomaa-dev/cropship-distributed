import { IsString, IsOptional, IsArray, IsEnum, IsDateString, IsInt, Min } from 'class-validator';
import { UserCountry, CustomerType } from '@shared/domain/enums';

export class CreateCampaignDto {
  @IsString()
  name: string;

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
  @IsString() // BigInt represented as string in JSON
  totalBudget?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  maxRedemptions?: number;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  endsAt: string;
}
