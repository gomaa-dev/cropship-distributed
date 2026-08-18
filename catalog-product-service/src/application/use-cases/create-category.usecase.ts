import { Injectable } from '@nestjs/common';
import { BaseUseCase } from '@shared/domain/base/usecase.base';
import { CreateCategoryCommand } from '../commands/create-category.command';
import { ICategoryRepository } from '../../domain/contracts/category.repository.interface';
import { Category } from '../../domain/aggregates/category.aggregate';
import { Slug } from '@catalog-product/domain/value-objects/slug.vo';
import { CategoryId } from '@catalog-product/domain/value-objects/category-id.vo';
import { 
  CategoryAlreadyExistsException, 
  ParentCategoryNotFoundException 
} from '../../domain/exceptions/category.exceptions';

@Injectable()
export class CreateCategoryUseCase extends BaseUseCase<CreateCategoryCommand, string> {
  constructor(private readonly categoryRepo: ICategoryRepository) {
    super();
  }

  async execute(command: CreateCategoryCommand): Promise<string> {
    // 1. Check for duplicate name/slug
    const existingName = await this.categoryRepo.findByNameEn(command.nameEn);
    if (existingName) {
      throw new CategoryAlreadyExistsException(command.nameEn);
    }

    const slug = command.slug ? Slug.create(command.slug) : Slug.fromName(command.nameEn);
    const existingSlug = await this.categoryRepo.findBySlug(slug.value);
    if (existingSlug) {
      throw new CategoryAlreadyExistsException(slug.value);
    }

    // 2. Validate parent if exists
    if (command.parentId) {
      const parent = await this.categoryRepo.findById(CategoryId.fromString(command.parentId));
      if (!parent) {
        throw new ParentCategoryNotFoundException(command.parentId);
      }
    }

    // 3. Create aggregate
    const category = Category.create({
      nameEn: command.nameEn,
      nameAr: command.nameAr,
      slug: slug.value,
      descriptionEn: command.descriptionEn,
      descriptionAr: command.descriptionAr,
      imageUrl: command.imageUrl,
      parentId: command.parentId,
      isActive: command.isActive,
      sortOrder: command.sortOrder,
    });

    // 4. Save
    await this.categoryRepo.save(category);

    return category.id.value;
  }
}

