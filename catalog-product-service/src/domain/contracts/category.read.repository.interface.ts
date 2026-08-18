import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';

import {
  CategoryGridItemDto,
  CategoryListItemDto,
  CategoryResponseDto,
  CategoryWithProductCountDto,
} from '../../application/dtos/responses/category.response.dto';

export interface CategoryListQuery {
  page?: number;
  pageSize?: number;
  isActive?: boolean;
  parentId?: string | null;
}

export abstract class ICategoryReadRepository {
  abstract findById(id: string): Promise<CategoryResponseDto | null>;
  abstract findBySlug(slug: string): Promise<CategoryResponseDto | null>;
  abstract findRootCategories(query: CategoryListQuery): Promise<ListResult<CategoryListItemDto>>;
  abstract findChildren(parentId: string, isActive?: boolean): Promise<CategoryGridItemDto[]>;
  abstract findAll(query: CategoryListQuery): Promise<ListResult<CategoryGridItemDto>>;
  abstract findAllWithProductCount(
    query: CategoryListQuery,
  ): Promise<ListResult<CategoryWithProductCountDto>>;
}


