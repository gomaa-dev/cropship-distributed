import { Injectable } from '@nestjs/common';
import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PaginationUtil } from '@shared/common/utils/pagination/utils/pagination.util';
import { PaginationDto } from '@shared/common/utils/pagination/dtos/pagination.dto';

import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';

import { ListProductsRequestDto } from '../../application/dtos/requests/list-products.request.dto';
import { IProductReadRepository } from '../../domain/contracts/product-read.repository.interface';
import { InvalidProductSearchFilterException } from '../../domain/exceptions/product.exceptions';
import { IProductQueryService } from '../contracts/product-query.service.interface';
import { ProductListingDTO } from '../mappers/product-dto.mapper';

@Injectable()
export class ProductQueryService implements IProductQueryService {
  constructor(
    private readonly productReadRepo: IProductReadRepository,
    private readonly cacheService: ICacheService,
  ) {}

  async list(query: ListProductsRequestDto): Promise<PaginatedResult<ProductListingDTO>> {
    const {
      search,
      categoryId,
      supplierId,
      isActive,
      sortBy,
      sortOrder,
      parentCategoryId,
      page,
      limit,
    } = query;

    if (categoryId && parentCategoryId) {
      throw new InvalidProductSearchFilterException({
        reason: 'CONFLICTING_CATEGORY_FILTERS',
      });
    }

    const { items, total } = await this.productReadRepo.search({
      search,
      categoryId,
      parentCategoryId,
      supplierId,
      isActive,
      page: page ?? 1,
      limit: limit ?? 10,
      sortBy,
      sortOrder,
    });

    return PaginationUtil.paginate(items, total, limit ?? 10, page ?? 1);
  }

  async getMostSelling(query: PaginationDto): Promise<PaginatedResult<ProductListingDTO>> {
    const { page = 1, limit = 10 } = query;
    const cacheKey = `products:most-selling:page:${page}:limit:${limit}`;

    // Try to get from cache first
    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    const offset = (page - 1) * limit;
    const { items, total } = await this.productReadRepo.getMostSelling(limit, offset);

    const result = PaginationUtil.paginate(items, total, limit, page);

    // Cache for 6 hours (21600 seconds)
    await this.cacheService.set(cacheKey, JSON.stringify(result), 21600);

    return result;
  }
}


