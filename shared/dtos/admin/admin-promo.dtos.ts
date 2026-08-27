import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { DiscountType } from '@shared/domain/enums';

export class CreateCampaignDto {
  @ApiProperty({ example: 'Ramadan 2026' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Special offers for Ramadan month', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: ['LOYAL_CUSTOMERS'], required: false })
  @IsArray()
  @IsOptional()
  targetSegment?: string[];

  @ApiProperty({ example: 1000000, description: 'Budget in cents' })
  @IsInt()
  @Min(0)
  totalBudget: number;

  @ApiProperty({ example: '2026-04-01T00:00:00Z' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2026-05-01T00:00:00Z' })
  @IsDateString()
  endDate: string;

  @ApiProperty({ example: 5000, required: false })
  @IsInt()
  @IsOptional()
  maxRedemptions?: number;
}

export class CreatePromoCodeDto {
  @ApiProperty({ example: 'RAMADAN20' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ enum: DiscountType, example: DiscountType.PERCENTAGE })
  @IsEnum(DiscountType)
  discountType: DiscountType;

  @ApiProperty({ example: 2000, description: 'Value in basis points (20% = 2000) or cents' })
  @IsInt()
  @Min(1)
  discountValue: number;

  @ApiProperty({ example: 5000, description: 'Max discount in cents', required: false })
  @IsInt()
  @IsOptional()
  maxDiscountAmount?: number;

  @ApiProperty({ example: 10000, description: 'Min order value in cents', required: false })
  @IsInt()
  @IsOptional()
  minOrderValue?: number;

  @ApiProperty({ example: 1000, required: false })
  @IsInt()
  @IsOptional()
  usageLimitTotal?: number;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @IsOptional()
  usageLimitPerCustomer?: number;

  @ApiProperty({ example: '2026-04-01T00:00:00Z' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2026-05-01T00:00:00Z' })
  @IsDateString()
  endDate: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', required: false })
  @IsString()
  @IsOptional()
  campaignId?: string;
}

export class UpdateCampaignDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ required: false })
  @IsArray()
  @IsOptional()
  targetSegment?: string[];

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  totalBudget?: number;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  endDate?: string;
}
