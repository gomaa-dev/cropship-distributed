import { WishlistItem } from '../aggregates/wishlist-item.entity';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';

export abstract class IWishlistItemRepository {
  abstract save(wishlistItem: WishlistItem): Promise<void>;
  abstract deleteByUserAndProduct(userId: UserId, productId: ProductId): Promise<boolean>;
  abstract findByUserAndProduct(userId: UserId, productId: ProductId): Promise<WishlistItem | null>;
  abstract findAllByUserId(userId: UserId): Promise<WishlistItem[]>;
}


