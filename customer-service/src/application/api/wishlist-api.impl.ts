import { Injectable } from '@nestjs/common';
import { IWishlistAPI } from '@shared/api/wishlist-api.interface';
import { WishlistItemDTO } from '@shared/dtos/wishlist-item.dto';
import { WishlistQueryService } from '../queries/wishlist-query.service';

@Injectable()
export class WishlistAPI implements IWishlistAPI {
  constructor(private readonly wishlistQueryService: WishlistQueryService) {}

  async getWishlistByUserId(userId: string): Promise<WishlistItemDTO[]> {
    const result = await this.wishlistQueryService.getWishlistByUserId(userId, 1, 1000); // Get all (up to 1000)
    return [...result.items];
  }
}

