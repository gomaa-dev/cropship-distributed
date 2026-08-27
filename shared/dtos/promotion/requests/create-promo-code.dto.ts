import { IsString, IsOptional, IsEnum, IsInt, IsDateString, IsArray, IsUUID, IsBoolean, Min } from 'class-validator';
import { DiscountType } from '@shared/domain/enums';

export class CreatePromoCodeDto {
  @IsOptional()
  @IsUUID()
  campaignId?: string;

  @IsString()
  code: string;

  @IsEnum(DiscountType)
  discountType: DiscountType;

  @IsString() // BigInt as string
  discountValue: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsString()
  maxDiscountAmount?: string;

  @IsOptional()
  @IsString()
  minOrderValue?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  maxUsesTotal?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  maxUsesPerCustomer?: number;

  @IsDateString()
  validFrom: string;

  @IsDateString()
  validUntil: string;

  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  applicableProductIds?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  applicableCategoryIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  excludedProductIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  restrictToCustomerIds?: string[];

  @IsOptional()
  @IsBoolean()
  restrictToFirstOrder?: boolean;
}
