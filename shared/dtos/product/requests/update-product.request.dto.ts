import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNumber, IsOptional, IsPositive, IsString, IsUUID, MinLength } from 'class-validator';

export class UpdateProductRequestDto {
  @ApiPropertyOptional({ example: 'Potato Updated' })
  @IsString()
  @IsOptional()
  @MinLength(2)
  nameEn?: string;

  @ApiPropertyOptional({ example: 'بطاطس محدث' })
  @IsString()
  @IsOptional()
  @MinLength(2)
  nameAr?: string;

  @ApiPropertyOptional({ example: 'Fresh organic potatoes updated description' })
  @IsString()
  @IsOptional()
  descriptionEn?: string;

  @ApiPropertyOptional({ example: 'وصف محدث للبطاطس' })
  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @ApiPropertyOptional({ example: 'SKU-001-UPDATED' })
  @IsString()
  @IsOptional()
  sku?: string;

  @ApiPropertyOptional({ example: 3000 })
  @IsInt()
  @IsOptional()
  @IsPositive()
  price?: number;

  @ApiPropertyOptional({ example: 0.1 })
  @IsNumber()
  @IsOptional()
  @IsPositive()
  priceUnit?: number;

  @ApiPropertyOptional({ example: 'uuid-of-category' })
  @IsUUID()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
