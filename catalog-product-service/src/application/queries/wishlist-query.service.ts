import { Injectable } from '@nestjs/common';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { WishlistItemPersistenceMapper } from '../../infra/mappers/wishlist-item-persistence.mapper';
import { WishlistDtoMapper } from '../mappers/wishlist-dto.mapper';

@Injectable()
export class WishlistQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async getWishlistByUserId(userId: string, page: number = 1, limit: number = 10) {
    const { skip, take } = PrismaUtil.paginate(page, limit);

    const [items, total] = await Promise.all([
      this.prisma.wishlistItem.findMany({
        where: { userId },
        include: { product: true },
        orderBy: { addedAt: 'desc' },
        skip,
        take,
      }),
      this.prisma.wishlistItem.count({
        where: { userId },
      }),
    ]);

    const mappedItems = items.map((item: any) =>
      WishlistDtoMapper.toResponseDto(WishlistItemPersistenceMapper.toDomain(item)),
    );

    return {
      items: mappedItems,
      total,
      page,
      limit,
    };
  }
}

