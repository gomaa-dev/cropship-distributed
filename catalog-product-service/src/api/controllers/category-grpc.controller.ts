import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CategoryQueryService } from '../../application/queries/category.query-service';
import { CreateCategoryUseCase } from '../../application/use-cases/create-category.usecase';
import { DeleteCategoryUseCase } from '../../application/use-cases/delete-category.usecase';
import { UpdateCategoryUseCase } from '../../application/use-cases/update-category.usecase';
import { CategoryChildrenQueryDto } from '@shared/dtos/product/requests/category-children.query.dto';
import { CategoryListQueryDto } from '@shared/dtos/product/requests/category-list.query.dto';
import { CreateCategoryRequestDto } from '@shared/dtos/product/requests/create-category.request.dto';
import { UpdateCategoryRequestDto } from '@shared/dtos/product/requests/update-category.request.dto';
import {
  CategoryGridItemDto,
  CategoryListItemDto,
  CategoryResponseDto,
  CategoryWithProductCountDto,
} from '@shared/dtos/product/responses/category.response.dto';

export interface CategorySlugPayload {
  slug: string;
}

export interface CategoryIdPayload {
  id: string;
}

@Controller()
export class CategoryGrpcController {
  constructor(
    private readonly categoryQueryService: CategoryQueryService,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
  ) {}

  @GrpcMethod('CatalogService', 'CategoryCreate')
  async create(data: CreateCategoryRequestDto): Promise<{ id: string }> {
    const id = await this.createCategoryUseCase.execute({
      name: data.name,
      description: data.description,
      parentId: data.parentId,
      isActive: data.isActive,
      displayOrder: data.displayOrder,
      iconUrl: data.iconUrl,
      imageUrl: data.imageUrl,
    } as any);
    return { id };
  }

  @GrpcMethod('CatalogService', 'CategoryList')
  async list(data: CategoryListQueryDto): Promise<CategoryGridItemDto[]> {
    return this.categoryQueryService.findAll(data);
  }

  @GrpcMethod('CatalogService', 'CategoryListRoot')
  async listRoot(data: CategoryListQueryDto): Promise<CategoryListItemDto[]> {
    return this.categoryQueryService.findRootCategories(data);
  }

  @GrpcMethod('CatalogService', 'CategoryListWithProductCount')
  async listWithProductCount(data: CategoryListQueryDto): Promise<CategoryWithProductCountDto[]> {
    return this.categoryQueryService.findAllWithProductCount(data);
  }

  @GrpcMethod('CatalogService', 'CategoryFindBySlug')
  async findBySlug(data: CategorySlugPayload): Promise<CategoryResponseDto> {
    return this.categoryQueryService.findBySlug(data.slug);
  }

  @GrpcMethod('CatalogService', 'CategoryFindChildren')
  async findChildren(data: CategoryChildrenQueryDto & CategoryIdPayload): Promise<CategoryGridItemDto[]> {
    return this.categoryQueryService.findChildren(data.id, data.isActive);
  }

  @GrpcMethod('CatalogService', 'CategoryFindById')
  async findById(data: CategoryIdPayload): Promise<CategoryResponseDto> {
    return this.categoryQueryService.findById(data.id);
  }

  @GrpcMethod('CatalogService', 'CategoryUpdate')
  async update(data: UpdateCategoryRequestDto & CategoryIdPayload): Promise<void> {
    await this.updateCategoryUseCase.execute({
      id: data.id,
      name: data.name,
      description: data.description,
      parentId: data.parentId,
      isActive: data.isActive,
      displayOrder: data.displayOrder,
      iconUrl: data.iconUrl,
      imageUrl: data.imageUrl,
    } as any);
  }

  @GrpcMethod('CatalogService', 'CategoryDelete')
  async delete(data: CategoryIdPayload): Promise<void> {
    await this.deleteCategoryUseCase.execute({ id: data.id });
  }
}
