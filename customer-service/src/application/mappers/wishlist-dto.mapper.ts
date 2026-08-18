import { WishlistItem } from '../../domain/entities/wishlist-item.entity';
import { WishlistItemDTO } from '@shared/contracts/wishlist/dtos/wishlist-item.dto'; // Fixing alias

export class WishlistDtoMapper {
  static toResponseDto(entity: WishlistItem, productOverride?: any): WishlistItemDTO {
    return {
      id: entity.toObject().id,
      productId: entity.productId.value,
      product: productOverride || null,
      addedAt: entity.addedAt,
    };
  }
}

