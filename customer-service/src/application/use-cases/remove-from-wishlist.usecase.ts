import { Injectable } from '@nestjs/common';
import { IWishlistItemRepository } from '../../domain/contracts/wishlist-item.repository.interface';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { RemoveFromWishlistCommand } from '../commands/remove-from-wishlist.command';
import { WishlistItemNotFoundException } from '../../domain/exceptions/wishlist.exceptions';

@Injectable()
export class RemoveFromWishlistUseCase {
  constructor(private readonly repository: IWishlistItemRepository) {}

  async execute(command: RemoveFromWishlistCommand): Promise<void> {
    const userId = UserId.fromString(command.userId);
    const productId = ProductId.fromString(command.productId);

    const deleted = await this.repository.deleteByUserAndProduct(userId, productId);

    if (!deleted) {
      throw new WishlistItemNotFoundException(command.userId, command.productId);
    }
  }
}

