import { Injectable } from '@nestjs/common';
import { IWishlistItemRepository } from '../../domain/contracts/wishlist-item.repository.interface';
import { WishlistItem } from '../../domain/aggregates/wishlist-item.entity';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { AddToWishlistCommand } from '../commands/add-to-wishlist.command';
import { IProductAPI } from '@shared/contracts/api/product-api.interface';
import { WishlistItemDTO } from '@shared/dtos/wishlist-item.dto';
import { WishlistDtoMapper } from '../mappers/wishlist-dto.mapper';
import { WishlistItemAlreadyExistsException } from '../../domain/exceptions/wishlist.exceptions';

@Injectable()
export class AddToWishlistUseCase {
  constructor(
    private readonly repository: IWishlistItemRepository,
    private readonly productApi: IProductAPI,
  ) {}

  async execute(command: AddToWishlistCommand): Promise<WishlistItemDTO> {
    const userId = UserId.fromString(command.userId);
    const productId = ProductId.fromString(command.productId);

    // 1. Validate product exists
    const product = await this.productApi.findById(productId);

    // 2. Check if already in wishlist
    const existing = await this.repository.findByUserAndProduct(userId, productId);
    if (existing) {
      throw new WishlistItemAlreadyExistsException(command.userId, command.productId);
    }

    // 3. Create and save
    const wishlistItem = WishlistItem.create(userId, productId);
    await this.repository.save(wishlistItem);

    return WishlistDtoMapper.toResponseDto(wishlistItem, product);
  }
}


