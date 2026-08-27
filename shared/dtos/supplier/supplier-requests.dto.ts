import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateFarmerRequestDto {
  @ApiProperty({ example: 'Green Valley Farm' })
  @IsString()
  @IsNotEmpty()
  businessName: string;

  @ApiPropertyOptional({ example: 'Giza, Egypt' })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiPropertyOptional({ example: '+201012345678' })
  @IsString()
  @IsOptional()
  contactPhone?: string;

  @ApiPropertyOptional({ example: 'farmer@example.com' })
  @IsEmail()
  @IsOptional()
  contactEmail?: string;

  @ApiPropertyOptional({ example: 10.5 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  farmSize?: number;

  @ApiPropertyOptional({ example: 'Crops' })
  @IsString()
  @IsOptional()
  farmType?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  organicCertified?: boolean;

  @ApiPropertyOptional({ example: ['ISO-9001'], type: [String] })
  @IsArray()
  @IsOptional()
  certifications?: string[];

  @ApiPropertyOptional({ example: 'Drip' })
  @IsString()
  @IsOptional()
  irrigationType?: string;

  @ApiPropertyOptional({ example: 'Clay' })
  @IsString()
  @IsOptional()
  soilType?: string;
}

export class CreateWholesalerRequestDto {
  @ApiProperty({ example: 'Cairo Fresh Produce' })
  @IsString()
  @IsNotEmpty()
  businessName: string;

  @ApiPropertyOptional({ example: 'Cairo, Egypt' })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiPropertyOptional({ example: '+201012345679' })
  @IsString()
  @IsOptional()
  contactPhone?: string;

  @ApiPropertyOptional({ example: 'wholesaler@example.com' })
  @IsEmail()
  @IsOptional()
  contactEmail?: string;

  @ApiPropertyOptional({ example: 500.0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  warehouseSize?: number;

  @ApiPropertyOptional({ example: 1000.0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  storageCapacity?: number;

  @ApiPropertyOptional({ example: 'TL-12345' })
  @IsString()
  @IsOptional()
  tradeLicense?: string;

  @ApiPropertyOptional({ example: 'TX-98765' })
  @IsString()
  @IsOptional()
  taxNumber?: string;

  @ApiPropertyOptional({ example: 50.0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  deliveryRadius?: number;

  @ApiPropertyOptional({ example: 10.0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  minOrderQuantity?: number;

  @ApiPropertyOptional({ example: 5 })
  @IsNumber()
  @IsOptional()
  supplierCount?: number;
}

export class VerifySupplierRequestDto {
  @ApiProperty({ example: true })
  @IsBoolean()
  verified: boolean;

  @ApiProperty({ example: 'Verified documents and farm inspection complete' })
  @IsString()
  @IsNotEmpty()
  notes: string;
}

export class UpdateSupplierRequestDto {
  @ApiPropertyOptional({ example: 'Updated Business Name' })
  @IsString()
  @IsOptional()
  businessName?: string;

  @ApiPropertyOptional({ example: 'Updated Location' })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiPropertyOptional({ example: '+201012345678' })
  @IsString()
  @IsOptional()
  contactPhone?: string;

  @ApiPropertyOptional({ example: 'contact@example.com' })
  @IsEmail()
  @IsOptional()
  contactEmail?: string;

  @ApiPropertyOptional({ example: 12.0 })
  @IsNumber()
  @IsOptional()
  farmSize?: number;

  @ApiPropertyOptional({ example: 'Organic Fruit' })
  @IsString()
  @IsOptional()
  farmType?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  organicCertified?: boolean;

  @ApiPropertyOptional({ example: ['ISO-9001'], type: [String] })
  @IsArray()
  @IsOptional()
  certifications?: string[];

  @ApiPropertyOptional({ example: 'Sprinkler' })
  @IsString()
  @IsOptional()
  irrigationType?: string;

  @ApiPropertyOptional({ example: 'Loam' })
  @IsString()
  @IsOptional()
  soilType?: string;

  @ApiPropertyOptional({ example: 600.0 })
  @IsNumber()
  @IsOptional()
  warehouseSize?: number;

  @ApiPropertyOptional({ example: 1200.0 })
  @IsNumber()
  @IsOptional()
  storageCapacity?: number;

  @ApiPropertyOptional({ example: 'TL-54321' })
  @IsString()
  @IsOptional()
  tradeLicense?: string;

  @ApiPropertyOptional({ example: 'TX-56789' })
  @IsString()
  @IsOptional()
  taxNumber?: string;

  @ApiPropertyOptional({ example: 75.0 })
  @IsNumber()
  @IsOptional()
  deliveryRadius?: number;

  @ApiPropertyOptional({ example: 20.0 })
  @IsNumber()
  @IsOptional()
  minOrderQuantity?: number;

  @ApiPropertyOptional({ example: 8 })
  @IsNumber()
  @IsOptional()
  supplierCount?: number;
}
