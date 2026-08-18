/**
 * Create Product Request DTO
 * Defines the contract for product creation
 */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsPositive, IsString, IsUUID, MinLength } from 'class-validator';

export class CreateProductRequestDto {
  @ApiProperty({ example: 'potato' })
  @IsString()
  @MinLength(1)
  slug: string;

  @ApiProperty({ example: 'Potato' })
  @IsString()
  @MinLength(2)
  nameEn: string;

  @ApiProperty({ example: 'بطاطس' })
  @IsString()
  @MinLength(2)
  nameAr: string;

  @ApiProperty({ example: 'kg' })
  @IsString()
  @MinLength(1)
  unit: string;

  @ApiProperty({ example: 2500 })
  @IsInt()
  @IsPositive()
  price: number;

  @ApiProperty({ example: 0.1, default: 1 })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  priceUnit?: number;

  @ApiProperty({ example: 'uuid-of-supplier' })
  @IsUUID()
  supplierId: string;

  @ApiPropertyOptional({ example: 'Fresh organic potatoes' })
  @IsString()
  @IsOptional()
  descriptionEn?: string;

  @ApiPropertyOptional({ example: 'بطاطس عضوية طازجة' })
  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @ApiPropertyOptional({ example: 'SKU-001' })
  @IsString()
  @IsOptional()
  sku?: string;

  @ApiPropertyOptional({ example: 100.5 })
  @IsNumber()
  @IsOptional()
  initialStock?: number;

  @ApiPropertyOptional({ example: 10.2 })
  @IsNumber()
  @IsOptional()
  minStock?: number;

  @ApiPropertyOptional({ example: 500 })
  @IsNumber()
  @IsOptional()
  maxStock?: number;

  @ApiPropertyOptional({ example: 'uuid-of-category' })
  @IsUUID()
  @IsOptional()
  categoryId?: string;

  @ApiPropertyOptional({ example: ['organic', 'fresh'] })
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional({ example: ['https://example.com/image.jpg'] })
  @IsString({ each: true })
  @IsOptional()
  images?: string[];
}
