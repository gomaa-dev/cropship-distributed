import { ApiProperty } from '@nestjs/swagger';
import { DiscountType } from '@shared/domain/enums';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNumber, IsOptional, Min } from 'class-validator';

export class SetProductDiscountRequestDto {
  @ApiProperty({ description: 'Discount type', enum: DiscountType })
  @IsEnum(DiscountType)
  type: DiscountType;

  @ApiProperty({ description: 'Discount value (basis points for PERCENTAGE, minor units for FIXED_AMOUNT)', example: 2000 })
  @IsNumber()
  @Min(0)
  value: number;

  @ApiProperty({ description: 'Discount start time', required: false, nullable: true })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  startDate?: Date | null;

  @ApiProperty({ description: 'Discount end time', required: false, nullable: true })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  endDate?: Date | null;
}
