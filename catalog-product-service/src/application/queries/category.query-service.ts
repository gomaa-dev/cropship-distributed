import { Injectable } from '@nestjs/common';

import {
  CategoryListItemDto,
  CategoryResponseDto,
  CategoryWithProductCountDto,
  CategoryGridItemDto,
} from '../../application/dtos/responses/category.response.dto';
import {
  CategoryListQuery,
  ICategoryReadRepository,
} from '../../domain/contracts/category.read.repository.interface';
import {
  CategoryNotFoundBySlugException,
  CategoryNotFoundException,
} from '../../domain/exceptions/category.exceptions';

@Injectable()
export class CategoryQueryService {
  constructor(private readonly categoryReadRepository: ICategoryReadRepository) {}

  async findById(id: string): Promise<CategoryResponseDto> {
    const category = await this.categoryReadRepository.findById(id);
    if (!category) {
      throw new CategoryNotFoundException(id);
    }
    return category;
  }

  async findBySlug(slug: string): Promise<CategoryResponseDto> {
    const category = await this.categoryReadRepository.findBySlug(slug);
    if (!category) {
      throw new CategoryNotFoundBySlugException(slug);
    }
    return category;
  }

  async findRootCategories(query: CategoryListQuery): Promise<CategoryListItemDto[]> {
    const result = await this.categoryReadRepository.findRootCategories(query);
    return [...result.items];
  }

  async findChildren(parentId: string, isActive?: boolean): Promise<CategoryGridItemDto[]> {
    const items = await this.categoryReadRepository.findChildren(parentId, isActive);
    return [...items];
  }

  async findAll(query: CategoryListQuery): Promise<CategoryGridItemDto[]> {
    const result = await this.categoryReadRepository.findAll(query);
    return [...result.items];
  }

  async findAllWithProductCount(query: CategoryListQuery): Promise<CategoryWithProductCountDto[]> {
    const result = await this.categoryReadRepository.findAllWithProductCount(query);
    return [...result.items];
  }
}

