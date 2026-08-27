import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class CreateProductRequestDto {
  @ApiProperty({ example: 'Organic Apples' })
  @IsString()
  @IsNotEmpty()
  nameEn: string;

  @ApiProperty({ example: 'تفاح عضوي' })
  @IsString()
  @IsNotEmpty()
  nameAr: string;

  @ApiPropertyOptional({ example: 'Fresh organic apples' })
  @IsString()
  @IsOptional()
  descriptionEn?: string;

  @ApiPropertyOptional({ example: 'تفاح عضوي طازج' })
  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @ApiProperty({ example: 15.5 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 'kg' })
  @IsString()
  @IsNotEmpty()
  unit: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  @IsNotEmpty()
  categoryId: string;

  @ApiPropertyOptional({ example: 'SKU-123' })
  @IsString()
  @IsOptional()
  sku?: string;

  @ApiPropertyOptional({ example: ['https://example.com/image.jpg'], type: [String] })
  @IsArray()
  @IsOptional()
  images?: string[];

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(0)
  stock: number;
}
