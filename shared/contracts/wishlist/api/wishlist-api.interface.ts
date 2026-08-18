import { WishlistItemDTO } from '../dtos/wishlist-item.dto';

export abstract class IWishlistAPI {
  abstract getWishlistByUserId(userId: string): Promise<WishlistItemDTO[]>;
}
