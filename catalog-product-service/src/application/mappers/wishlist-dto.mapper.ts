import { WishlistItem } from '../../domain/aggregates/wishlist-item.entity';
import { WishlistItemDTO } from '../../../shared/dtos/wishlist-item.dto';

export class WishlistDtoMapper {
  static toResponseDto(entity: WishlistItem, productOverride?: any): WishlistItemDTO {
    return {
      id: entity.toObject().id,
      productId: entity.productId.value,
      product: productOverride || entity.toProductListing(),
      addedAt: entity.addedAt,
    };
  }
}
