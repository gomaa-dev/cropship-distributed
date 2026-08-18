import { ApiProperty } from '@nestjs/swagger';
import { DiscountType } from '@shared/domain/enums';
import { ProductSpecifications } from '@shared/domain/types/product-specifications.type';
import { ProductImagesDTO } from '../../internal/domain/aggregates/value-objects/product-images.vo';

/**
 * Product Quantity Configuration DTO
 */
export class ProductQuantityDTO {
  @ApiProperty({ description: 'Minimum orderable quantity', example: 1 })
  min: number;

  @ApiProperty({ description: 'Maximum orderable quantity (cap)', example: 50 })
  max: number;

  @ApiProperty({ description: 'Quantity increment step', example: 6 })
  step: number;

  @ApiProperty({ description: 'Default quantity for picker', example: 6 })
  default: number;
}

/**
 * Product Stock Information DTO
 */
export class ProductStockDTO {
  @ApiProperty({ description: 'Current physical stock', example: 5 })
  current: number;

  @ApiProperty({ description: 'Maximum stock capacity', example: 100 })
  max: number | null;

  @ApiProperty({ description: 'Threshold for low stock warning', example: 10 })
  low_stock_threshold: number;

  @ApiProperty({ description: 'Whether the product is currently in stock', example: true })
  isInStock: boolean;
}

/**
 * Product Listing DTO
 * Data Transfer Object for product listing (minimal fields)
 */
export class ProductListingDTO {
  @ApiProperty({
    description: 'Product ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Product name in English',
    example: 'Organic Apples',
  })
  nameEn: string;

  @ApiProperty({
    description: 'Product name in Arabic',
    example: 'تفاح عضوي',
  })
  nameAr: string;

  @ApiProperty({
    description: 'Product price in decimal format',
    example: 15.5,
  })
  price: number;

  @ApiProperty({
    description: 'The unit of measurement for the price',
    example: 0.1,
    default: 1,
  })
  priceUnit: number;

  @ApiProperty({
    description: 'Product unit (e.g., kg, pc)',
    example: 'kg',
  })
  unit: string;

  @ApiProperty({
    description: 'Category identifier',
    example: '880e8400-e29b-41d4-a716-446655440001',
  })
  categoryId: string | null;

  @ApiProperty({
    description: 'Quantity handling configuration',
    type: ProductQuantityDTO,
  })
  quantity: ProductQuantityDTO;

  @ApiProperty({
    description: 'Stock status information',
    type: ProductStockDTO,
  })
  stock: ProductStockDTO;

  @ApiProperty({
    description: 'Product images',
    example: { main: 'https://example.com/main.webp', gallery: ['https://example.com/gallery1.webp'] },
    nullable: true,
  })
  images: ProductImagesDTO | null;

  @ApiProperty({
    description: 'Whether the product is active',
    example: true,
  })
  isActive: boolean;

  @ApiProperty({
    description: 'Whether the product is featured',
    example: false,
  })
  isFeatured: boolean;

  @ApiProperty({
    description: 'Product specifications',
    required: false,
    nullable: true,
  })
  specifications: ProductSpecifications | null;

  @ApiProperty({ description: 'Discount type', enum: DiscountType, nullable: true })
  discountType: DiscountType | null;

  @ApiProperty({ description: 'Discount value (basis points or minor units)', example: 2000, nullable: true })
  discountValue: number | null;

  @ApiProperty({ description: 'Discount start time', example: '2026-01-01T00:00:00Z', nullable: true })
  discountStartsAt: string | null;

  @ApiProperty({ description: 'Discount end time', example: '2026-12-31T23:59:59Z', nullable: true })
  discountEndsAt: string | null;

  @ApiProperty({ description: 'Pre-calculated discounted price', example: 12.4, nullable: true })
  discountedPrice: number | null;

  @ApiProperty({ description: 'Computed discount percentage', example: 20, nullable: true })
  discountPercentage: number | null;
}

/**
 * Product DTO
 * Data Transfer Object for single product view (full details)
 */
export class ProductDTO {
  @ApiProperty({
    description: 'Product ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Product name in English',
    example: 'Organic Apples',
  })
  nameEn: string;

  @ApiProperty({
    description: 'Product name in Arabic',
    example: 'تفاح عضوي',
  })
  nameAr: string;

  @ApiProperty({
    description: 'Product price in decimal format',
    example: 15.5,
  })
  price: number;

  @ApiProperty({
    description: 'The unit of measurement for the price',
    example: 0.1,
    default: 1,
  })
  priceUnit: number;

  @ApiProperty({
    description: 'Product unit (e.g., kg, pc)',
    example: 'kg',
  })
  unit: string;

  @ApiProperty({
    description: 'English description',
    example: 'Product description in English',
  })
  descriptionEn: string | null;

  @ApiProperty({
    description: 'Arabic description',
    example: 'وصف المنتج بالعربية',
  })
  descriptionAr: string | null;

  @ApiProperty({
    description: 'Stock Keeping Unit',
    example: 'SKU-123',
  })
  sku: string | null;

  @ApiProperty({
    description: 'Whether the product is seasonal',
    example: false,
  })
  seasonalFlag: boolean;

  @ApiProperty({
    description: 'Product tags',
    example: ['organic', 'fresh'],
    type: [String],
  })
  tags: readonly string[];

  @ApiProperty({
    description: 'Product rating',
    example: 4.5,
  })
  rating: number;

  @ApiProperty({
    description: 'Total number of reviews',
    example: 120,
  })
  total_reviews: number;

  @ApiProperty({
    description: 'Category identifier',
    example: '880e8400-e29b-41d4-a716-446655440001',
  })
  categoryId: string | null;

  @ApiProperty({
    description: 'Quantity handling configuration',
    type: ProductQuantityDTO,
  })
  quantity: ProductQuantityDTO;

  @ApiProperty({
    description: 'Stock status information',
    type: ProductStockDTO,
  })
  stock: ProductStockDTO;

  @ApiProperty({
    description: 'Product images',
    example: { main: 'https://example.com/main.webp', gallery: ['https://example.com/gallery1.webp'] },
    nullable: true,
  })
  images: ProductImagesDTO | null;

  @ApiProperty({
    description: 'Whether the product is active',
    example: true,
  })
  isActive: boolean;

  @ApiProperty({
    description: 'Whether the product is featured',
    example: false,
  })
  isFeatured: boolean;

  @ApiProperty({
    description: 'Product specifications',
    required: false,
    nullable: true,
  })
  specifications: ProductSpecifications | null;

  @ApiProperty({ description: 'Discount type', enum: DiscountType, nullable: true })
  discountType: DiscountType | null;

  @ApiProperty({ description: 'Discount value (basis points or minor units)', example: 2000, nullable: true })
  discountValue: number | null;

  @ApiProperty({ description: 'Discount start time', example: '2026-01-01T00:00:00Z', nullable: true })
  discountStartsAt: string | null;

  @ApiProperty({ description: 'Discount end time', example: '2026-12-31T23:59:59Z', nullable: true })
  discountEndsAt: string | null;

  @ApiProperty({ description: 'Pre-calculated discounted price', example: 12.4, nullable: true })
  discountedPrice: number | null;

  @ApiProperty({ description: 'Computed discount percentage', example: 20, nullable: true })
  discountPercentage: number | null;
}
