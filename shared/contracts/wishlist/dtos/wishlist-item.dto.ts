import { ApiProperty } from '@nestjs/swagger';
import { ProductListingDTO } from '@shared/contracts/product/dtos/product.dto';

export class WishlistItemDTO {
  @ApiProperty({
    description: 'The unique identifier of the wishlist item',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'The product identifier',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  productId: string;

  @ApiProperty({
    description: 'The full product data',
    type: ProductListingDTO,
    required: false,
    nullable: true,
  })
  product: ProductListingDTO | null;

  @ApiProperty({
    description: 'When the item was added to the wishlist',
    example: '2026-04-07T12:00:00Z',
  })
  addedAt: Date;
}
