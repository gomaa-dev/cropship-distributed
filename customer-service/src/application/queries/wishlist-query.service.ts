import { Injectable } from '@nestjs/common';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { WishlistDtoMapper } from '../mappers/wishlist-dto.mapper';
import { WishlistItem } from '../../domain/entities/wishlist-item.entity';

@Injectable()
export class WishlistQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async getWishlistByUserId(userId: string, page: number = 1, limit: number = 10) {
    const { skip, take } = PrismaUtil.paginate(page, limit);

    const [items, total] = await Promise.all([
      this.prisma.wishlistItem.findMany({
        where: { userId },
        orderBy: { addedAt: 'desc' },
        skip,
        take,
      }),
      this.prisma.wishlistItem.count({
        where: { userId },
      }),
    ]);

    // TODO(BLOCKING): Functional Regression - Wishlist returns null product data!
    // We decoupled the domain aggregate from the Product module, but we haven't wired up IProductApi yet.
    // As a result, the frontend wishlist will show items with no name, price, or image.
    // MUST FIX before launch: Inject IProductApi, fetch product snapshots for these items, and map them here.
    const mappedItems = items.map((item: any) =>
      WishlistDtoMapper.toResponseDto(WishlistItem.rehydrate(item)),
    );

    return {
      items: mappedItems,
      total,
      page,
      limit,
    };
  }
}

