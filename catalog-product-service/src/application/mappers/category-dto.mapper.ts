import { Prisma } from '@prisma/client';

import {
  CategoryGridItemDto,
  CategoryListItemDto,
  CategoryResponseDto,
  CategoryWithProductCountDto,
} from '../../application/dtos/responses/category.response.dto';

type CategoryWithCount = Prisma.CategoryEntityGetPayload<{
  include: { _count: { select: { products: true } } };
}>;

export class CategoryDtoMapper {
  static toResponse(data: CategoryWithCount): CategoryResponseDto {
    return {
      id: data.id,
      nameEn: data.nameEn,
      nameAr: data.nameAr,
      slug: data.slug,
      descriptionEn: data.descriptionEn,
      descriptionAr: data.descriptionAr,
      imageUrl: data.imageUrl,
      parentId: data.parentId,
      isActive: data.isActive,
      sortOrder: data.sortOrder,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  }

  static toListItem(data: CategoryWithCount): CategoryListItemDto {
    return {
      id: data.id,
      nameEn: data.nameEn,
      nameAr: data.nameAr,
      slug: data.slug,
      descriptionEn: data.descriptionEn,
      descriptionAr: data.descriptionAr,
      imageUrl: data.imageUrl,
      parentId: data.parentId,
      isActive: data.isActive,
      sortOrder: data.sortOrder,
    };
  }

  static toListItemWithCount(data: CategoryWithCount): CategoryWithProductCountDto {
    return {
      id: data.id,
      nameEn: data.nameEn,
      nameAr: data.nameAr,
      slug: data.slug,
      descriptionEn: data.descriptionEn,
      descriptionAr: data.descriptionAr,
      imageUrl: data.imageUrl,
      parentId: data.parentId,
      isActive: data.isActive,
      sortOrder: data.sortOrder,
      productCount: data._count.products,
    };
  }

  static toResponseMany(data: CategoryWithCount[]): CategoryResponseDto[] {
    return data.map((item) => this.toResponse(item));
  }

  static toListItemMany(data: CategoryWithCount[]): CategoryListItemDto[] {
    return data.map((item) => this.toListItem(item));
  }

  static toGridItem(data: CategoryWithCount): CategoryGridItemDto {
    return {
      id: data.id,
      nameEn: data.nameEn,
      nameAr: data.nameAr,
      slug: data.slug,
      imageUrl: data.imageUrl,
      parentId: data.parentId,
    };
  }

  static toGridItemMany(data: CategoryWithCount[]): CategoryGridItemDto[] {
    return data.map((item) => this.toGridItem(item));
  }

  static toListItemWithCountMany(data: CategoryWithCount[]): CategoryWithProductCountDto[] {
    return data.map((item) => this.toListItemWithCount(item));
  }
}

